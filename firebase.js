import admin from "firebase-admin";

let app;

export function getFirebaseAdmin() {
  if (!app) {
    app = admin.initializeApp();
  }
  return admin;
}
