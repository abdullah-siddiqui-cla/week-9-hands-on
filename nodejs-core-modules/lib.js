const crypto = require("crypto");

function randomString(length) {
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0; i < length; i++) {
    const randomNumber = Math.random();
    const index = Math.floor(randomNumber * chars.length);
    password += chars.charAt(index);
  }
  return password;
}

const AES_ALGO = "aes-256-ctr";

function keyBufferFromString(key) {
  return crypto.createHash("sha256").update(String(key)).digest();
}

function encrypt(string, key) {
  const keyBuf = keyBufferFromString(key);
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(AES_ALGO, keyBuf, iv);
  let encrypted = cipher.update(string, "utf8", "hex");
  encrypted += cipher.final("hex");
  return `${iv.toString("hex")}:${encrypted}`;
}

function decrypt(cipherText, key) {
  const keyBuf = keyBufferFromString(key);
  const colon = cipherText.indexOf(":");
  const iv = Buffer.from(cipherText.slice(0, colon), "hex");
  const encrypted = cipherText.slice(colon + 1);
  const decipher = crypto.createDecipheriv(AES_ALGO, keyBuf, iv);
  let decrypted = decipher.update(encrypted, "hex", "utf8");
  decrypted += decipher.final("utf8");
  return decrypted;
}

module.exports = {
  randomString,
  encrypt,
  decrypt,
};
