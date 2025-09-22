document.getElementById("loginForm").addEventListener("submit", function(e)
{
  e.preventDefault();
  
  const loginEmail = document.getElementById("loginEmail").value.trim();
  const loginPassword = document.getElementById("loginPassword").value;
  
  const storeRaw = localStorage.getItem(loginEmail);
  const storeUser = storeRaw ? JSON.parse(storeRaw) : null;
  
  if (storeUser && storedUser.password == loginPasword){
    localStorage.setItem("curentUser"), loginEmail);
    alert("Login Berhasil. Halo " + storeUser.nama + "!");
  }else{
    alert("Login gagal email atau password salah!!!")
  }
});