import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  password: string; // stored in localStorage (plaintext for demo)
  // flag for admin users
  isAdmin?: boolean;
  // ISO timestamp of last login
  lastLogin?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => boolean;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;
  requireAuth: () => boolean;
  showAuthModal: boolean;
  setShowAuthModal: (open: boolean) => void;
  // admin utilities
  getAllProfiles?: () => UserProfile[];
  upsertProfile?: (profile: UserProfile) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);

  // localStorage helpers
  const STORAGE_USER = "authUser";
  const STORAGE_PROFILES = "userProfiles";

  const saveCurrentUser = (u: UserProfile | null) => {
    if (u) {
      localStorage.setItem(STORAGE_USER, JSON.stringify(u));
    } else {
      localStorage.removeItem(STORAGE_USER);
    }
  };

  // upsert profile list - if email exists update, otherwise push
  const upsertProfile = (profile: UserProfile) => {
    const list: UserProfile[] = JSON.parse(
      localStorage.getItem(STORAGE_PROFILES) || "[]",
    );
    const idx = list.findIndex((p) => p.email === profile.email);
    if (idx >= 0) {
      list[idx] = profile;
    } else {
      list.push(profile);
    }
    localStorage.setItem(STORAGE_PROFILES, JSON.stringify(list));
  };

  const getAllProfiles = (): UserProfile[] => {
    return JSON.parse(localStorage.getItem(STORAGE_PROFILES) || "[]");
  };

  const DEFAULT_ADMIN_EMAIL = "admin@example.com";

  const login = (email: string, password: string) => {
    // lookup profile by email
    const profiles: UserProfile[] = JSON.parse(
      localStorage.getItem(STORAGE_PROFILES) || "[]",
    );
    const profile = profiles.find((p) => p.email === email);
    if (!profile) {
      // no account exists
      return false;
    }
    // must match password
    if (profile.password !== password) {
      return false;
    }
    // update last login timestamp and persist changes
    profile.lastLogin = new Date().toISOString();
    upsertProfile(profile);

    setUser(profile);
    saveCurrentUser(profile);
    setShowAuthModal(false);
    return true;
  };

  const signup = (name: string, email: string, password: string) => {
    // create profile and persist
    const profile: UserProfile = {
      id: `user-${Date.now()}`,
      name,
      email,
      password,
      isAdmin: email === DEFAULT_ADMIN_EMAIL,
      lastLogin: new Date().toISOString(),
    };
    upsertProfile(profile);
    setUser(profile);
    saveCurrentUser(profile);
    setShowAuthModal(false);
  };

  const logout = () => {
    setUser(null);
    saveCurrentUser(null);
  };

  const requireAuth = () => {
    if (!user) {
      setShowAuthModal(true);
      return false;
    }
    return true;
  };

  // hydrate user from storage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_USER);
    if (stored) {
      try {
        const u: UserProfile = JSON.parse(stored);
        setUser(u);
      } catch {}
    }
  }, []);

  return (
    <AuthContext.Provider
      value={
        {
          user,
          isLoggedIn: !!user,
          login,
          signup,
          logout,
          requireAuth,
          showAuthModal,
          setShowAuthModal,
          // expose admin helper
          getAllProfiles,
          upsertProfile,
        } as AuthContextType
      }
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
