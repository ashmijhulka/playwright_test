import XLSX from 'xlsx'
export function getdata(row,column){
    const workbook=XLSX.readFile('Testdata/testdata.xlsx')
    const sheet=workbook.Sheets['loginpage']
    const celladdress=XLSX.utils.encode_cell({
        r:row-1,
        c:column-1
    })
    const cell=sheet[celladdress]
    return cell?cell.v:undefined
}
