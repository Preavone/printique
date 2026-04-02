export const registerUser = (email: string, password: string) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  users.push({ email, password });

  localStorage.setItem("users", JSON.stringify(users));
};

export const loginUser = (email: string, password: string) => {
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  const user = users.find(
    (u: any) => u.email === email && u.password === password
  );

  if (user) {
    localStorage.setItem("loggedIn", "true");
    return true;
  }

  return false;
};

export const logoutUser = () => {
  localStorage.removeItem("loggedIn");
};

export const isLoggedIn = () => {
  return localStorage.getItem("loggedIn") === "true";
};