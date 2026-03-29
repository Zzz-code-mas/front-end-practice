//新增数据函数
function addRow(){
    // 获取节点
    var table = document.getElementById('table');
    //console.log(table);
    //获取插入位置
    var length = table.rows.length;
    //console.log(length);
    
    //插入行节点
    var newRow = table.insertRow(length);
    console.log(newRow);
    //插入列节点
    var namecol = newRow.insertCell(0);
    var phonecol= newRow.insertCell(1);
    var actioncol = newRow.insertCell(2);
    //console.log(newRow);

    //修改文本内容
    namecol.innerHTML = '未命名';
    phonecol.innerHTML = '无联系方式';
    actioncol.innerHTML = '<button onclick="editRow(this)">编辑</button> <button onclick="deleteRow(this)">删除</button>';

}

//删除数据函数
function deleteRow(button){
    //console.log(button);
    var row = button.parentNode.parentNode;
    //console.log(row);
    row.parentNode.removeChild(row);
}

//编辑数据函数
function editRow(button){
    //console.log(button);
    //获取节点
    var row = button.parentNode.parentNode;
    var name = row.cells[0];
    var phone = row.cells[1];

    //弹窗
    var inputname = prompt("请输入名字：");
    var inputphone = prompt("请输出联系方式：");

    name.innerHTML=inputname;
    phone.innerHTML=inputphone;
}