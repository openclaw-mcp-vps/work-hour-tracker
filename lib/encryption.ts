import CryptoJS from "crypto-js";

export function encryptPayload(payload: unknown, passphrase: string) {
  return CryptoJS.AES.encrypt(JSON.stringify(payload), passphrase).toString();
}

export function decryptPayload<T>(ciphertext: string, passphrase: string): T | null {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, passphrase);
    const raw = bytes.toString(CryptoJS.enc.Utf8);

    if (!raw) {
      return null;
    }

    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function deriveSyncHash(syncPhrase: string) {
  return CryptoJS.SHA256(syncPhrase).toString(CryptoJS.enc.Hex);
}
