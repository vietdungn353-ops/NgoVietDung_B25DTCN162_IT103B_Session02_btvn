let bookName = prompt("Hãy nhập tên sách");
let bookType = prompt("Hãy nhập thể loại sách").toLowerCase().trim();
let bookStatus = prompt("Hãy nhập tình trạng sách").toLowerCase().trim();
let bookValue;


if(bookStatus == "có sẵn"){
    bookValue = true;
}else if(bookStatus == "đang mượn"){
    bookValue = false;
}else{
    bookValue = "-1";
}

if(bookType == "văn học" || bookType == "truyện"){
    console.log("Sách này có thể đọc để giải trí");
}else if(bookType == "khoa học" || bookType == "lịch sử"){
    if(bookValue){
        console.log("Sách này có sẵn trong thư viện");
    }else if(!bookValue){
        console.log("Sách đã được mượn");
    }else if(bookValue==="-1"){
        console.log("Trạng thái sách không hợp lệ");
    }
}

