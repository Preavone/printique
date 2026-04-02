import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "sonner";

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AuthModal = ({ open, onOpenChange }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, signup } = useAuth();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error("Please fill in all fields");
      return;
    }
    if (isLogin) {
      const ok = login(email, password);
      if (ok) {
        toast.success("Welcome back! 👋");
      } else {
        // determine reason: either no profile or wrong password
        const profiles: any[] = JSON.parse(
          localStorage.getItem("userProfiles") || "[]",
        );
        const has = profiles.find((p) => p.email === email);
        if (!has) {
          toast.error("No account found – please sign up first.");
        } else {
          toast.error("Incorrect password. Try again.");
        }
        return;
      }
    } else {
      if (!name) {
        toast.error("Please enter your name");
        return;
      }
      // ensure email not already registered
      const profiles: any[] = JSON.parse(
        localStorage.getItem("userProfiles") || "[]",
      );
      if (profiles.find((p) => p.email === email)) {
        toast.error("Email already in use – please log in.");
        return;
      }
      signup(name, email, password);
      toast.success("Account created! 🎉");
    }
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-2xl text-gradient-red">
            {isLogin ? "Welcome Back" : "Create Account"}
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          {!isLogin && (
            <div className="space-y-2">
              <Label className="text-muted-foreground">Full Name</Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="bg-secondary border-border"
              />
            </div>
          )}
          <div className="space-y-2">
            <Label className="text-muted-foreground">Email</Label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="bg-secondary border-border"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-muted-foreground">Password</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="bg-secondary border-border"
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-gradient-red text-primary-foreground font-semibold hover:opacity-90"
          >
            {isLogin ? "Sign In" : "Sign Up"}
          </Button>
          <p className="text-center text-sm text-muted-foreground">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline"
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
