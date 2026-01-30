let userName = prompt("Mời nhập tên người dùng");
let role = prompt("Mời nhập vai trò Admin || Student || Guest").toLowerCase().trim();
let account_balance = prompt("Mời nhập số dư tài khoản");
let card_status = prompt("Mời nhập trạng thái của thẻ");
let date = prompt("Số ngày quá hạn trả sách");

if(role=="admin"){
    console.log(`Chào ${role} bạn có toàn quyền hệ thống`);
}else if(role=="student"){
    console.log(`Chào ${role} bạn có thể mượn sách`);
}else if(role=="guest"){
    console.log(`Chào ${role} bạn chỉ có thể đọc sách tại chỗ`);
}else{
    console.log("Lỗi vai trò");
}

let check = userName!=null && (role=="admin"|| role=="student") && account_balance>0 && card_status==="true";
if(check){
    console.log("Đủ điều kiện mượn sách");
}else{
    console.log("Không đủ điều kiện");
}

if(date==0){
    console.log("Cảm ơn bạn đã đúng hạn");
}else if(date>=1 && date<=5){
    console.log("Tổng tiền phạt", date*5000);
}else if(date<=10){
    console.log("Tổng số tiền phạt", date*10000);
}else if(date>10){
    console.log("Phạt 200.000 đồng, khóa tài khoản");
    card_status = false;
}else{
    console.log("Dữ liệu không hợp lệ")
}
