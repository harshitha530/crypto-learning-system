/* SECTION SWITCH */
function showSection(id){
 document.querySelectorAll('.section').forEach(s=>s.style.display='none');
 document.getElementById(id).style.display='block';
}

/* THEORY WITH IMAGES */
function showTheory(type){
 let content="";
 let image="";

 if(type==="crypto"){
  content = `
    <h3>Cryptography</h3>
    <p>Cryptography is the science of securing communication and data.</p>

    <ul>
      <li><b>Confidentiality:</b> Only authorized users can access</li>
      <li><b>Integrity:</b> Data is not modified</li>
      <li><b>Authentication:</b> Verifies identity</li>
      <li><b>Non-repudiation:</b> Cannot deny sending</li>
    </ul>

    <p>Used in banking, messaging apps, passwords.</p>
  `;

  image = `<img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/Cryptography_diagram.png" width="100%" style="border-radius:10px;">`;
 }

 else if(type==="encryption"){
  content = `
    <h3>Encryption</h3>
    <p>Encryption converts plain text into cipher text using a key.</p>

    <ul>
      <li>Protects sensitive data</li>
      <li>Used in secure communication</li>
    </ul>
  `;

  image = `<img src="https://upload.wikimedia.org/wikipedia/commons/3/3f/Symmetric_encryption.png" width="100%" style="border-radius:10px;">`;
 }

 else if(type==="decryption"){
  content = `
    <h3>Decryption</h3>
    <p>Decryption converts cipher text back to readable text.</p>

    <ul>
      <li>Requires correct key</li>
      <li>Ensures authorized access</li>
    </ul>
  `;

  image = `<img src="https://upload.wikimedia.org/wikipedia/commons/8/8d/Encryption_decryption.png" width="100%" style="border-radius:10px;">`;
 }

 else if(type==="aes"){
  content = `
    <h3>AES Algorithm</h3>
    <p>AES is a powerful symmetric encryption algorithm.</p>

    <ul>
      <li>Fast and secure</li>
      <li>Used in banking & WiFi</li>
    </ul>
  `;

  image = `<img src="https://upload.wikimedia.org/wikipedia/commons/5/50/AES_encryption_flow.png" width="100%" style="border-radius:10px;">`;
 }

 else if(type==="rsa"){
  content = `
    <h3>RSA Algorithm</h3>
    <p>RSA is an asymmetric encryption algorithm.</p>

    <ul>
      <li>Public key → encryption</li>
      <li>Private key → decryption</li>
    </ul>
  `;

  image = `<img src="https://upload.wikimedia.org/wikipedia/commons/4/4c/RSA_encryption_diagram.png" width="100%" style="border-radius:10px;">`;
 }

 document.getElementById("theoryContent").innerHTML = content;
 document.getElementById("theoryImage").innerHTML = image;
}

/* CAESAR */
function caesarEncrypt(t,k){
 return t.split('').map(c=>String.fromCharCode(c.charCodeAt(0)+k)).join('');
}
function caesarDecrypt(t,k){
 return t.split('').map(c=>String.fromCharCode(c.charCodeAt(0)-k)).join('');
}

/* RSA DEMO */
function rsaEncrypt(t){ return btoa(t); }
function rsaDecrypt(t){ return atob(t); }

/* ENCRYPT */
function encrypt(){
 let t=text.value;
 let k=key.value;
 let a=algo.value;

 let start=performance.now();
 let r="";

 if(a==='aes') r=CryptoJS.AES.encrypt(t,k).toString();
 else if(a==='caesar') r=caesarEncrypt(t,parseInt(k));
 else if(a==='base64') r=btoa(t);
 else if(a==='sha256') r=CryptoJS.SHA256(t).toString();
 else if(a==='rsa') r=rsaEncrypt(t);

 let end=performance.now();

 result.innerText="Encrypted: "+r;
 drawGraph(end-start);
}

/* DECRYPT */
function decrypt(){
 let t=text.value;
 let k=key.value;
 let a=algo.value;
 let r="";

 if(a==='aes'){
  let bytes=CryptoJS.AES.decrypt(t,k);
  r=bytes.toString(CryptoJS.enc.Utf8);
 }
 else if(a==='caesar') r=caesarDecrypt(t,parseInt(k));
 else if(a==='base64') r=atob(t);
 else if(a==='sha256') r="Cannot decrypt hash";
 else if(a==='rsa') r=rsaDecrypt(t);

 result.innerText="Decrypted: "+r;
}

/* GRAPH */
function drawGraph(time){
 new Chart(document.getElementById('chart'),{
  type:'bar',
  data:{
    labels:['Execution Time'],
    datasets:[{
      label:'Milliseconds',
      data:[time],
      backgroundColor:'#667eea'
    }]
  }
 });
}

/* PASSWORD STRENGTH */
function checkPassword(){
 let p=pass.value;
 let width=30;
 let txt="Weak";

 if(p.length>8 && /[A-Z]/.test(p) && /[0-9]/.test(p)){
  width=100; txt="Strong";
 }
 else if(p.length>5){
  width=60; txt="Medium";
 }

 fill.style.width=width+"%";
 strength.innerText="Strength: "+txt;
}

/* DEFAULT LOAD */
showSection('simulator');