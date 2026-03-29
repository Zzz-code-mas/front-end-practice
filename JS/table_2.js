//新增数据
function addRow(){
    // 获取节点
    var table = document.getElementById('table');
    //console.log(table);
    var length = table.rows.length;
    
    //插入行节点
    var newRow = table.insertRow(length);
    //console.log(newRow);
    //插入列节点
    var order = newRow.insertCell(0);
    var name= newRow.insertCell(1);
    var product = newRow.insertCell(2);
    var count = newRow.insertCell(3);
    var time = newRow.insertCell(4);
    var status = newRow.insertCell(5);
    var action = newRow.insertCell(6);
    //console.log(newRow);

    order.innerHTML='请输入';
    name.innerHTML='请输入';
    product.innerHTML='请输入';
    count.innerHTML='请输入';
    time.innerHTML='请输入';
    status.innerHTML='请输入';
    action.innerHTML = '<button onclick="editRow(this)">编辑</button> <button onclick="deleteRow(this)">删除</button>';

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
    var order = row.cells[0];
    var name = row.cells[1];
    var product = row.cells[2];
    var count = row.cells[3];
    var time = row.cells[4];
    var status = row.cells[5];

    //弹窗
    var inputorder = prompt("请输入订单号：");
    var inputname = prompt("请输出客户名：");
    var inputproduct = prompt("请输出产品：");
    var inputcount = prompt("请输出数量：");
    var inputtime = prompt("请输出交货期：");
    var inputstatus = prompt("请输出状态：");

    order.innerHTML=inputorder;
    name.innerHTML=inputname;
    product.innerHTML=inputproduct;
    count.innerHTML=inputcount;
    time.innerHTML=inputtime;
    status.innerHTML=inputstatus;

}