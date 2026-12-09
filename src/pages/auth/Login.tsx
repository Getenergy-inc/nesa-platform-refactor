import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Mail, Lock, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import nesaStamp from "@/assets/nesa-stamp.jpeg";

export default function Login() {
  const { t } = useTranslation("pages");
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const nextUrl = searchParams.get("next") 
    || searchParams.get("from") 
    || searchParams.get("callbackUrl") 
    || searchParams.get("redirect") 
    || "/dashboard";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await signIn(email, password);
      
      const { data: userData } = await supabase.auth.getUser();
      if (userData?.user) {
        const { data: roles } = await supabase
          .from("user_roles")
          .select("role")
          .eq("user_id", userData.user.id);
        
        const isJudge = roles?.some(r => r.role === "jury" || r.role === "admin");
        
        if (isJudge && nextUrl.startsWith("/judge")) {
          toast.success(t("auth.login.welcomeBack"));
          
          const { error: otpError } = await supabase.auth.signInWithOtp({
            email: email,
            options: { shouldCreateUser: false },
          });

          if (otpError) {
            console.error("OTP send error:", otpError);
            toast.warning("OTP verification may be required");
          }

          navigate(`/otp?email=${encodeURIComponent(email)}&redirect=${encodeURIComponent(nextUrl)}`);
          return;
        }

        const { data: profile } = await supabase
          .from("profiles")
          .select("full_name, referred_by_chapter_id")
          .eq("user_id", userData.user.id)
          .maybeSingle();

        if (profile?.referred_by_chapter_id) {
          const { data: chapter } = await supabase
            .from("chapters")
            .select("name, region")
            .eq("id", profile.referred_by_chapter_id)
            .maybeSingle();

          if (chapter) {
            const name = profile.full_name?.split(" ")[0] || "";
            toast.success(
              `Welcome back${name ? `, ${name}` : ""}!`, {
                description: `Viewing: ${chapter.name} Chapter${chapter.region ? ` • ${chapter.region}` : ""}. Track your chapter activity and active campaigns on your dashboard.`,
              }
            );
            navigate(nextUrl);
            return;
          }
        }
      }
      
      toast.success(t("auth.login.welcomeBack"));
      navigate(nextUrl);
    } catch (error: any) {
      toast.error(error.message || t("auth.login.invalidCredentials"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Sign in to your authorised workspace | NESA-Africa</title>
        <meta name="description" content="Use only your assigned account." />
      </Helmet>
      <div className="min-h-screen bg-charcoal flex flex-col items-center justify-center px-4 py-12">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <Link to="/" className="flex items-center gap-3">
            <img src={nesaStamp} alt="NESA Africa" className="h-14 w-14 rounded-full object-contain" />
            <span className="font-display text-xl font-bold text-white">NESA Africa</span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="w-full max-w-md"
        >
          <Card className="border-white/10 bg-charcoal-light shadow-2xl">
            <CardHeader className="space-y-2 text-center pb-4">
              <CardTitle className="font-display text-2xl text-white">Sign in to your authorised workspace</CardTitle>
              <CardDescription className="text-white/60">
                Use only your assigned account.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-5">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-white/80">{t("auth.login.email")}</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                    <Input
                      id="email"
                      type="email"
                      placeholder={t("auth.login.emailPlaceholder")}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="pl-10 bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-gold/50"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password" className="text-white/80">{t("auth.login.password")}</Label>
                    <Link
                      to="/forgot-password"
                      className="text-xs text-gold hover:underline"
                    >
                      {t("auth.login.forgotPassword")}
                    </Link>
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/40" />
                    <Input
                      id="password"
                      type="password"
                      placeholder={t("auth.login.passwordPlaceholder")}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="pl-10 bg-white/5 border-white/15 text-white placeholder:text-white/30 focus:border-gold/50"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-dark text-charcoal font-semibold h-11"
                  disabled={loading}
                >
                  {loading ? (
                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Signing in...</>
                  ) : (
                    t("auth.login.signIn")
                  )}
                </Button>
              </form>

            </CardContent>

            <CardFooter className="flex flex-col gap-3 pt-0">
              <Link to="/contact?topic=technical" className="text-sm text-gold underline">Technical support</Link>
            </CardFooter>
          </Card>
        </motion.div>
      </div>
    </>
  );
}
