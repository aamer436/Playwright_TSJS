const ExcelJS=require('exceljs')

async function writeexcelTest(searchText,replaceText,filePath) {
    const workbook=new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet=workbook.getWorksheet('Sheet1');
    const output=await readExcelTest(worksheet,searchText)
    const cell=worksheet.getCell(output.row,output.column);
    cell.value=replaceText;
    await workbook.xlsx.writeFile(filePath)
}

async function readExcelTest(worksheet,searchText){
    let output={row:-1,column:-1}
    worksheet.eachRow((row,rowNumber)=>{
        row.eachCell((cell,cellNumber)=>{
            if(cell.value === searchText){
                //cell.value='aabc1';
                output.row=rowNumber;
                output.column=cellNumber;
                console.log(rowNumber, cellNumber);
            }
        })
    })
    return output;
}

writeexcelTest("Name","UpdatedName","Users.xlsx");




// const workbook=new ExcelJS.Workbook();
// workbook.xlsx.readFile("Users.xlsx").then(function(){
//     const worksheet=workbook.getWorksheet('Sheet1');

//     worksheet.eachRow((row,rowNumber)=>{
//         row.eachCell((cell,cellNumber)=>{
//             console.log(cell.value);
//     })

// })

//})
