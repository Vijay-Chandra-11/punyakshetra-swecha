import { apiClient } from ".";
import { RecordCreate, RecordRead, Body_upload_record_api_v1_records_upload_post } from "@/types/api";
import { v4 as uuidv4 } from 'uuid';

// --- File Upload Functions ---

const CHUNK_SIZE = 5 * 1024 * 1024; // 5 MB

const uploadChunk = (formData: FormData): Promise<any> => {
    const token = localStorage.getItem("accessToken");
    const headers = new Headers();
    if (token) {
        headers.append("Authorization", `Bearer ${token}`);
    }
    return fetch("https://api.corpus.swecha.org/api/v1/records/upload/chunk", {
        method: "POST",
        body: formData,
        headers,
    }).then(res => {
        if (!res.ok) throw new Error("A file chunk failed to upload. Please try again.");
        return res.json();
    });
};

const finalizeUpload = (data: Body_upload_record_api_v1_records_upload_post): Promise<RecordRead> => {
    const token = localStorage.getItem("accessToken");
    const headers = new Headers({ 'Content-Type': 'application/x-www-form-urlencoded' });
    if (token) {
        headers.append("Authorization", `Bearer ${token}`);
    }
    const body = new URLSearchParams();
    for (const key in data) {
        const value = data[key as keyof Body_upload_record_api_v1_records_upload_post];
        if (value !== null && value !== undefined) {
            body.append(key, String(value));
        }
    }
    return fetch("https://api.corpus.swecha.org/api/v1/records/upload", {
        method: "POST",
        headers,
        body: body.toString(),
    }).then(async (res) => {
        if (!res.ok) {
            const errorData = await res.json().catch(() => ({ detail: "Failed to finalize upload." }));
            throw new Error(errorData.detail);
        }
        return res.json();
    });
};

export const createRecordWithUpload = async (file: File, recordData: Partial<RecordCreate>): Promise<RecordRead> => {
    const upload_uuid = uuidv4();
    const total_chunks = Math.ceil(file.size / CHUNK_SIZE);
    for (let i = 0; i < total_chunks; i++) {
        const start = i * CHUNK_SIZE;
        const end = Math.min(start + CHUNK_SIZE, file.size);
        const chunk = file.slice(start, end);
        const formData = new FormData();
        formData.append("chunk", chunk);
        formData.append("filename", file.name);
        formData.append("chunk_index", String(i));
        formData.append("total_chunks", String(total_chunks));
        formData.append("upload_uuid", upload_uuid);
        await uploadChunk(formData);
    }
    const finalizationData: Body_upload_record_api_v1_records_upload_post = {
        title: recordData.title!,
        description: recordData.description,
        category_id: recordData.category_id!,
        user_id: recordData.user_id!,
        media_type: recordData.media_type!,
        upload_uuid: upload_uuid,
        filename: file.name,
        total_chunks: total_chunks,
        latitude: recordData.location?.latitude,
        longitude: recordData.location?.longitude,
        release_rights: recordData.release_rights!,
        language: recordData.language!,
        use_uid_filename: false,
    };
    return finalizeUpload(finalizationData);
};

// --- Text-Only Record Creation ---

/**
 * Creates a record without an associated file upload (e.g., for text stories).
 * @param recordData - The metadata for the record.
 * @returns A promise resolving to the created record's data.
 */
export const createTextRecord = (recordData: RecordCreate): Promise<RecordRead> => {
  return apiClient<RecordRead>("/api/v1/records/", {
    method: "POST",
    body: JSON.stringify(recordData),
  });
};

