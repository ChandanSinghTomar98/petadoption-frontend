import MockAdapter from "axios-mock-adapter";
import api from "../api";

const mock = new MockAdapter(api, { delayResponse: 400 });

/** Initial mock data **/
let pets = [
  { _id: "p1", name: "Bella", species: "Dog", breed: "Labrador", age: "Adult", photoUrl: "https://placedog.net/640/480?id=1", status: "Available" },
  { _id: "p2", name: "Milo", species: "Cat", breed: "Siamese", age: "Kitten", photoUrl: "https://placekitten.com/640/480", status: "Available" },
  { _id: "p3", name: "Lucy", species: "Dog", breed: "Beagle", age: "Puppy", photoUrl: "https://placedog.net/640/480?id=2", status: "Adopted" }
];

let users = [
  { _id: "u1", name: "Demo User", email: "user@demo.com", password: "password", role: "user" },
  { _id: "a1", name: "Admin", email: "admin@demo.com", password: "admin", role: "admin" }
];

let applications = [
  // example: { _id:"app1", petId:"p1", userId:"u1", status:"Pending", message:"I love dogs" }
];

/** Helpers **/
const makeToken = (user) => {
  // mock token is base64 user id|role
  return btoa(`${user._id}|${user.role}`);
};
const parseToken = (token) => {
  try {
    const [id, role] = atob(token).split("|");
    return users.find((u) => u._id === id) || { _id: id, role };
  } catch (e) {
    return null;
  }
};

/** Auth: login **/
mock.onPost("/auth/login").reply((cfg) => {
  const { email, password } = JSON.parse(cfg.data);
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return [401, { message: "Invalid credentials" }];
  const token = makeToken(user);
  return [200, { token, user: { _id: user._id, name: user.name, email: user.email, role: user.role } }];
});

/** Auth: register **/
mock.onPost("/auth/register").reply((cfg) => {
  const { name, email, password } = JSON.parse(cfg.data);
  if (users.find((u) => u.email === email)) return [409, { message: "Email taken" }];
  const id = `u${Date.now()}`;
  const newUser = { _id: id, name, email, password, role: "user" };
  users.push(newUser);
  const token = makeToken(newUser);
  return [201, { token, user: { _id: newUser._id, name: newUser.name, email: newUser.email, role: newUser.role } }];
});

/** GET /pets (supports search, filters, page) **/
mock.onGet("/pets").reply((cfg) => {
  const params = cfg.params || {};
  let list = [...pets];
  if (params.search) {
    const q = params.search.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(q) || p.breed.toLowerCase().includes(q));
  }
  if (params.species) list = list.filter((p) => p.species === params.species);
  if (params.age) list = list.filter((p) => p.age === params.age);
  // pagination
  const page = parseInt(params.page || "1", 10);
  const pageSize = parseInt(params.pageSize || "6", 10);
  const total = list.length;
  const start = (page - 1) * pageSize;
  const paged = list.slice(start, start + pageSize);
  return [200, { data: paged, total }];
});

/** GET pet by id **/
mock.onGet(new RegExp("/pets/*")).reply((cfg) => {
  const id = cfg.url.split("/").pop();
  const pet = pets.find((p) => p._id === id);
  if (!pet) return [404, { message: "Not found" }];
  return [200, pet];
});

/** POST application (authenticated) **/
mock.onPost("/applications").reply((cfg) => {
  const token = cfg.headers.Authorization?.split(" ")[1];
  const user = token ? parseToken(token) : null;
  if (!user) return [401, { message: "Unauthorized" }];
  const { petId, message } = JSON.parse(cfg.data);
  const pet = pets.find((p) => p._id === petId);
  if (!pet) return [400, { message: "Pet not found" }];
  if (pet.status !== "Available") return [400, { message: "Pet not available" }];
  // prevent duplicate application
  if (applications.find((a) => a.petId === petId && a.userId === user._id)) {
    return [409, { message: "You already applied" }];
  }
  const app = { _id: `app${Date.now()}`, petId, userId: user._id, status: "Pending", message };
  applications.push(app);
  return [201, app];
});

/** GET user applications **/
mock.onGet("/applications/me").reply((cfg) => {
  const token = cfg.headers.Authorization?.split(" ")[1];
  const user = token ? parseToken(token) : null;
  if (!user) return [401, { message: "Unauthorized" }];
  const mine = applications.filter((a) => a.userId === user._id).map((a) => {
    const pet = pets.find((p) => p._id === a.petId);
    return { ...a, pet };
  });
  return [200, mine];
});

/** ADMIN: CRUD pets **/
mock.onPost("/admin/pets").reply((cfg) => {
  const token = cfg.headers.Authorization?.split(" ")[1];
  const user = token ? parseToken(token) : null;
  if (!user || user.role !== "admin") return [403, { message: "Forbidden" }];
  const payload = JSON.parse(cfg.data);
  const newPet = { _id: `p${Date.now()}`, ...payload };
  pets.push(newPet);
  return [201, newPet];
});

mock.onPut(new RegExp("/admin/pets/*")).reply((cfg) => {
  const token = cfg.headers.Authorization?.split(" ")[1];
  const user = token ? parseToken(token) : null;
  if (!user || user.role !== "admin") return [403, { message: "Forbidden" }];
  const id = cfg.url.split("/").pop();
  const idx = pets.findIndex((p) => p._id === id);
  if (idx === -1) return [404, { message: "Not found" }];
  const payload = JSON.parse(cfg.data);
  pets[idx] = { ...pets[idx], ...payload };
  return [200, pets[idx]];
});

mock.onDelete(new RegExp("/admin/pets/*")).reply((cfg) => {
  const token = cfg.headers.Authorization?.split(" ")[1];
  const user = token ? parseToken(token) : null;
  if (!user || user.role !== "admin") return [403, { message: "Forbidden" }];
  const id = cfg.url.split("/").pop();
  pets = pets.filter((p) => p._id !== id);
  // also remove applications
  applications = applications.filter((a) => a.petId !== id);
  return [204];
});

/** ADMIN: view & update applications **/
mock.onGet("/admin/applications").reply((cfg) => {
  const token = cfg.headers.Authorization?.split(" ")[1];
  const user = token ? parseToken(token) : null;
  if (!user || user.role !== "admin") return [403, { message: "Forbidden" }];
  const list = applications.map((a) => ({
    ...a,
    pet: pets.find((p) => p._id === a.petId),
    user: users.find((u) => u._id === a.userId)
  }));
  return [200, list];
});

mock.onPut(new RegExp("/admin/applications/*")).reply((cfg) => {
  const token = cfg.headers.Authorization?.split(" ")[1];
  const user = token ? parseToken(token) : null;
  if (!user || user.role !== "admin") return [403, { message: "Forbidden" }];
  const id = cfg.url.split("/").pop();
  const payload = JSON.parse(cfg.data);
  const idx = applications.findIndex((a) => a._id === id);
  if (idx === -1) return [404, { message: "Not found" }];
  applications[idx] = { ...applications[idx], ...payload };
  // if approved -> set pet status
  if (payload.status === "Approved") {
    const pet = pets.find((p) => p._id === applications[idx].petId);
    if (pet) pet.status = "Adopted";
  }
  return [200, applications[idx]];
});
