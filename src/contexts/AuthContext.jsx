
import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
  getIdTokenResult,
} from "firebase/auth";
import {
  getIdToken
} from "firebase/auth";
import { auth, googleProvider } from "../firebase";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("patient");
  const [doctorId, setDoctorId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          // Refresh the token to get the latest Firebase custom claims
          const tokenResult = await getIdTokenResult(currentUser, true);

          setUser(currentUser);
          console.log("Logged-in user:", currentUser.email);
console.log("Firebase claims:", tokenResult.claims);
          setRole(tokenResult.claims.role || "patient");
          setDoctorId(tokenResult.claims.doctorId || null);
        } else {
          setUser(null);
          setRole("patient");
          setDoctorId(null);
        }
      } catch (error) {
        console.error("Error loading user role:", error);
        setUser(currentUser);
        setRole("patient");
        setDoctorId(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const register = async (name, email, password) => {
    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(result.user, {
      displayName: name,
    });

    return result.user;
  };

  const login = async (email, password) => {
    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    await getIdTokenResult(result.user, true);

    return result.user;
  };

  const googleLogin = async () => {
    const result = await signInWithPopup(auth, googleProvider);

    await getIdTokenResult(result.user, true);

    return result.user;
  };

  const logout = async () => {
    await signOut(auth);
  };
  const getAdminToken = useCallback(async () => {
  if (!user) {
    throw new Error("User is not logged in.");
  }

  return await getIdToken(user, true);
}, [user]);

  const authInfo = {
    user,
    role,
    doctorId,
    loading,
    register,
    login,
    googleLogin,
    logout,
    getAdminToken,
  };

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
