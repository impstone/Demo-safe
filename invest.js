const params = new URLSearchParams(window.location.search);
document.getElementById("amount").innerText = params.get("plan");

function payUSDT(){
  alert("User will approve USDT transaction to admin wallet");
}
