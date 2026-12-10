var Cipher = Java.type("javax.crypto.Cipher");
var SecretKeySpec = Java.type("javax.crypto.spec.SecretKeySpec");
var GCMParameterSpec = Java.type("javax.crypto.spec.GCMParameterSpec");
var Base64 = Java.type("java.util.Base64");
var JavaString = Java.type("java.lang.String");
 
// AES secret key
var secretKey = "djjnASAJDDS3vJDdHohfBRMpteVOQY4sUz7qMZUogk8=";
 
// Encrypted credentials
var encryptedUsername =
"AVrGvqwLQn+2NqF/:ALfE5KSW+xfs6F9rTA3lnRaBPjHq48/g";
 
var encryptedPassword =
"d4mCY+wacyYXdN/h:ipv9uG9Mh+lRw9utvWK3BF1TU1gdHkNz";
 
// AES-256-GCM decryption function
function decrypt(encryptedText) {
 
    var parts = encryptedText.split(":");
 
    var iv = Base64.getDecoder().decode(parts[0]);
    var encrypted = Base64.getDecoder().decode(parts[1]);
 
    var keyBytes = Base64.getDecoder().decode(secretKey);
 
    var key = new SecretKeySpec(keyBytes, "AES");
 
    var cipher = Cipher.getInstance("AES/GCM/NoPadding");
 
    var spec = new GCMParameterSpec(128, iv);
 
    cipher.init(Cipher.DECRYPT_MODE, key, spec);
 
    var decrypted = cipher.doFinal(encrypted);
 
    return new JavaString(decrypted, "UTF-8");
}
 
// Decrypt username and password
var username = decrypt(encryptedUsername);
var password = decrypt(encryptedPassword);
 log(username);
// Use in your login automation
// Example:
// Enter username using your AIQ login step with username
// Enter password using your AIQ login step with password
