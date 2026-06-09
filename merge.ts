export function merge(collection_1: number[], collection_2: number[], collection_3: number[]): number[] {
    const result: number[] = [];
    const c2_sorted: number[] = [];
    // ย้อนจาก มากไปน้อย เป็นน้อยไปมาก
    for (let i = collection_2.length - 1; i >= 0; i--) {
        c2_sorted.push(collection_2[i]);
    }
    // ใช้ pointer เพื่อยุบรวมและเรียงลำดับ
    let p1 = 0;
    let p2 = 0;
    let p3 = 0;
    // นับความยาวของแต่ละ Array 
    const len1 = collection_1.length;
    const len2 = c2_sorted.length;
    const len3 = collection_3.length;
    //วนลูปเช็คทุกๆ pointer ที่ยังมีข้อมูลอยู่
    while (p1 < len1 || p2 < len2 || p3 < len3) {
        //
        let min = Infinity;
        let chosenArray = 0;
        let found = false;
        //p1 เช็ค มีข้อมูลและน้อยกว่า min ปัจจุบัน
        if(p1<len1 && collection_1[p1] < min) {
            min = collection_1[p1];
            //console.log('min1', min);
            chosenArray = 1;
            found = true;
        }
        //p2 เช็ค มีข้อมูลและน้อยกว่า min ปัจจุบัน
        if(p2<len2 && c2_sorted[p2] < min) {
            min = c2_sorted[p2];
            //console.log('min2', min);
            chosenArray = 2;
            found = true;
        }
        //p3 เช็ค มีข้อมูลและน้อยกว่า min ปัจจุบัน
        if(p3<len3 && collection_3[p3] < min) {
            min = collection_3[p3];
            //console.log('min3', min);
            chosenArray = 3;
            found = true;
        }
        
        if (!found) break;
        result.push(min);
        // เลื่อน pointer ของ Array ที่ถูกเลือกไปข้างหน้า
        if (chosenArray === 1) p1++;
        else if (chosenArray === 2) p2++;
        else if (chosenArray === 3) p3++;
        
    }
    return result;
}