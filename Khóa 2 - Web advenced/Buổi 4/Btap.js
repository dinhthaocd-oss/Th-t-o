let hocSinh = [
    { ten: 'An', tuoi: 15, lop: '10A1' },
    { ten: 'Bình', tuoi: 16, lop: '11A2' },
    { ten: 'Châu', tuoi: 15, lop: '10A1' },
]
hocSinh.push({ ten: 'Dũng', tuoi: 17, lop: '11A3' })
for (let i = 0; i < hocSinh.length; i++){
console.log("Tên: " + hocSinh[i].ten + ", Tuổi: " + hocSinh[i].tuoi + ", Lớp: " + hocSinh[i].lop);
}
hocSinh.splice(2, 1);
console.log(hocSinh);