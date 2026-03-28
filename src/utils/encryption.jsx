import CryptoJS from "crypto-js";

const SECRET_KEY = process.env.REACT_APP_AES_SECRET_KEY;

// Encrypt
export const encrypt = (data) => {
  if (!data) return "";
  try {
    return CryptoJS.AES.encrypt(String(data), SECRET_KEY).toString();
  } catch (err) {
    console.error("[Encryption Error]", err);
    return data;
  }
};

// Decrypt
export const decrypt = (cipherText) => {
  if (!cipherText) return "";
  try {
    const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
  } catch (err) {
    console.error("[Decryption Error]", err);
    return cipherText;
  }
};

// Encrypt full appointment object
export const encryptAppointment = (appointment) => ({
  ...appointment,
  patientName: encrypt(appointment.patientName),
  doctorName:  encrypt(appointment.doctorName),
  date:        encrypt(appointment.date),
  time:        encrypt(appointment.time),
  status:      encrypt(appointment.status),
});

// Decrypt full appointment object
export const decryptAppointment = (appointment) => ({
  ...appointment,
  patientName: decrypt(appointment.patientName),
  doctorName:  decrypt(appointment.doctorName),
  date:        decrypt(appointment.date),
  time:        decrypt(appointment.time),
  status:      decrypt(appointment.status),
});