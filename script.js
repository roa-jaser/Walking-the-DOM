// 1.1 
let lastChild=document.body.lastElementChild.previousElementSibling;
let last=document.body.lastChild;
console.log(lastChild.tagName)
console.log(last.tagName)
console.log("----------------------------")
// 1.2 
console.log("children = ",lastChild.children)
console.log("children length = ",lastChild.children.length)
console.log("----------------------------")
// 1.3 
console.log("childNodes = ",lastChild.childNodes)
console.log("childNodes length = ",lastChild.childNodes.length)
console.log("diff.=",lastChild.childNodes.length-lastChild.children.length)
// childNodes contains all types of nodes (text, comments, elements),
//  while children contains only element nodes.
console.log("----------------------------")
// 2.1
let firstNode=document.body.childNodes[0];
let first=document.body.firstNode;
console.log("nodeType",firstNode.nodeType)// nodeType = 3 (Text node)
console.log("nodeName",firstNode.nodeName)// nodeName = "#text"
console.log("----------------------------")
// 2.2
console.log("section",lastChild.firstElementChild)
let first_par=lastChild.firstElementChild.firstElementChild;
console.log("first par.",first_par)
let second_par=first_par.nextElementSibling;
console.log("second par.",second_par)
console.log("siblings?",first_par.nextElementSibling===second_par)
console.log("----------------------------")
// 3.1  Unexpected text nodes in DOM 
let Unexpected_text=document.body.childNodes;
console.log("Unexpected_text = ",Unexpected_text)
Unexpected_text.forEach((node,i)=>{
    if(node.nodeType==3){
    console.log(`Text node at index ${i}:`,JSON.stringify(node.textContent))
    // display spaces and blank lines in the log.
    }
})
console.log("----------------------------")
