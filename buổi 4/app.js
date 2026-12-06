let hocsinh = [
    {
        ten: "dung",
        tuoi: "17",
        lop:"11A3"
    },
    {
        ten: "dac",
        tuoi: "16",
        lop:"10A6"
    }
    {
        ten: "du",
        tuoi: "14",
        lop:"8B6"
    }
]

hocSinh.push({
    ten: 'dung',
    tuoi: 17,
    lop: '11A3'
});

console.log("Danh sách học sinh:");
hocSinh.forEach(function(hs) {
    console.log(hs);
});

hocSinh[1].tuoi = 17;

hocSinh.splice(2, 1);

console.log("Danh sách sau khi cập nhật:");
console.log(hocSinh);