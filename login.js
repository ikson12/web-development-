function login()
{
var username=document.getElementById("user").value;
var password=document.getElementById("pass").value;

if(username=="admin" && password=="1234")
{
alert("Login Successful");
}
else
{
alert("Invalid Username or Password");
}
}