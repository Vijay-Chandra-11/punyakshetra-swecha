// src/pages/Login.tsx

import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Lock, Phone, Eye, EyeOff } from "lucide-react";

// Import the API functions we created
import { login, sendLoginOtp, verifyLoginOtp } from "@/lib/api/auth";

// Import your existing UI components
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Scene3D } from "@/components/3d/Scene3D";

export default function Login() {
  // --- State Management ---
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [isOtpSent, setIsOtpSent] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();

  // --- API Handlers ---
  
  const handlePasswordLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await login({ phone, password });
      navigate("/home"); // Redirect to home page on successful login
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login with password failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async () => {
    if (!phone) {
      setError("Please enter a phone number first.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const response = await sendLoginOtp({ phone_number: phone });
      alert(response.message); // Let the user know the OTP was sent
      setIsOtpSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to send OTP. Please check the phone number.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await verifyLoginOtp({ phone_number: phone, otp_code: otp });
      navigate("/home"); // Redirect to home page on successful login
    } catch (err) {
      setError(err instanceof Error ? err.message : "OTP verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 particle-bg relative overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 opacity-20">
        <Scene3D autoRotate={true} temples={2} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="bg-card/90 backdrop-blur-md border-primary/20 shadow-divine">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl temple-text">Welcome Back</CardTitle>
            <CardDescription>Sign in to your account to continue your temple journey</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="phone-password" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="phone-password">Password</TabsTrigger>
                <TabsTrigger value="phone-otp">OTP</TabsTrigger>
              </TabsList>

              {error && <p className="my-4 text-center text-sm text-red-500">{error}</p>}

              {/* Phone + Password Login Tab */}
              <TabsContent value="phone-password" className="space-y-4">
                <form onSubmit={handlePasswordLogin}>
                  <div className="space-y-2">
                    <Label htmlFor="phone-pw">Phone Number</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="phone-pw" type="tel" placeholder="+91 98765 43210" required className="pl-10" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                      <Input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" required className="pl-10 pr-10" value={password} onChange={(e) => setPassword(e.target.value)} />
                      <Button type="button" variant="ghost" size="icon" className="absolute right-1 top-1 h-8 w-8" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                      </Button>
                    </div>
                  </div>
                  <Button type="submit" className="w-full mt-4" variant="divine" disabled={loading}>
                    {loading ? "Signing In..." : "Sign In"}
                  </Button>
                </form>
              </TabsContent>

              {/* Phone + OTP Login Tab */}
              <TabsContent value="phone-otp" className="space-y-4">
                <form onSubmit={handleVerifyOtp}>
                  <div className="space-y-2">
                    <Label htmlFor="phone-otp-num">Phone Number</Label>
                    <div className="relative">
                       <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                       <Input id="phone-otp-num" type="tel" placeholder="+91 98765 43210" required className="pl-10" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={isOtpSent} />
                    </div>
                  </div>

                  {!isOtpSent ? (
                    <Button type="button" className="w-full" variant="divine" onClick={handleSendOtp} disabled={loading || !phone}>
                      {loading ? "Sending OTP..." : "Send OTP"}
                    </Button>
                  ) : (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="otp">Enter OTP</Label>
                        <Input id="otp" type="text" placeholder="123456" required value={otp} onChange={(e) => setOtp(e.target.value)} maxLength={6} />
                      </div>
                      <Button type="submit" className="w-full" variant="divine" disabled={loading || otp.length < 4}>
                        {loading ? "Verifying..." : "Verify & Login"}
                      </Button>
                      <Button variant="ghost" size="sm" className="w-full" onClick={() => { setIsOtpSent(false); setError(null); }}>
                        Change Number
                      </Button>
                    </>
                  )}
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-6 text-center space-y-4">
              <div className="text-sm text-muted-foreground">
                Get to know about us? {" "}
                <Link to="https://in.linkedin.com/company/viswamai" className="text-primary hover:text-primary-glow font-medium">
                  Follow us
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}