const alphabet = "abcdefghijklmnopqrstuvwxyz";

function encrypt (message, shiftValue)
{
  let encryptedMessage = "";
  for (let i = 0; i < message.length; i++) {
    let char = message[i].toLowerCase();

    if (alphabet.includes(lowerChar)) {
      const idx = alphabet.indexOf(lowerChar);
      const newIdx = (idx + shiftValue) % alphabet.length;
      encryptedMessage += alphabet[newIdx];

      if ((i + 1) % 2 === 0) {
        const randomIndex = Math.floor(Math.random() * 26);
        encryptedMessage += alphabet[randomIndex];
      }
    } else {
      encryptedMessage += char;
  }
  // Your encryption code here
  return encryptedMessage;
}

function decrypt (encryptedMessage, shiftValue)
{ 
  let decryptedMessage = "";
  for (let i = 0; i < encryptedMessage.length; i++) {
    if ( (i+1) % 3 !== 0 ) {
    const char = encryptedMessage [i].toLowerCase;
    if (alphabet.includes(char)) {
       const idx = alphabet.indexOf(char);
       const newIdx = (idx - shiftValue + alphabet.length) % alphabet.length;
       decryptedMessage += alphabet[newIdx];
    } else {
      decryptedMessage += alphabet[newIdx];
      }
    } else {
      decryptedMessage += char;
    }
  }
  // Your decryption code here
  return decryptedMessage;
}
console.log(decrypt("Iueuan jrxuq cjythdykwxaj mixkqtaeml ebv wHenckvbkei rqdmt fHukckvi.r Jbxuihus, tmxayiwfuxh sjxau amenhtv 'zQkhhuubyjkit' yjew jhxux mxydatij. zJxmu hvymhihj ajel kldlsuyjb dyju yiwuqzhdoi qjxwu waueo xjem jfxuy dpuntj dgkvuiwj", 42));
}
  