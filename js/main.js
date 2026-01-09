// document.write("manal");
// const x="manal";
// const y='fathy'
// document.write(x+'  '+y)
// document.write('${x}+'             '+${y}')
// const zakah=window.prompt();
// console.log(0.025*zakah)

// const v=window.prompt("enter your name");
// const r="manal@yahoo.com";
// // document.write(v==r);
// const num = ['manal','asmaa','sama','soso','you'];
// const num2=[1,2,3]



// document.write(num.unshift('sss'));

// document.write(`<br>`);
// document.write(num.includes('sama',3));
// document.write(`<br>`);
// document.write(num.reverse())

// document.write(num);
// document.write(typeof num)
// const f=window.prompt('enter ur name');
// const name2='kk';
// const hh=f.toLowerCase();

// document.write(f.trim())
// document.write(`<hr><hr>&nbsp&nbsp&nbsp&nbsp&nbsp`);
// document.write(this)
// function hhh(){
//     return this
// }

// console.log(hhh())
let obj1={
   name1:"manal",
   // hello:function(){
   //  return this.name;
   // }
}

// let obj2={
//    name2:"sama"
// }

// let obj3={
//    name3:"ali"
// }

// let obj4=Object.assign(obj1,obj2,obj3,{
//    name4:"soso"
// })

// document.write(obj4.name3="samaaaaa")

// document.write(obj.hello())
// let obj2=Object.create(obj,{
//    age:{value:20},
// });
// obj2.name="sama";
// document.write(obj2.hello())
// obj2.name="sama";
// document.write(obj2.name)


// container.appendChild(head)
// container.appendChild(para)
// container.appendChild(imgg)
// document.body.appendChild(container)

// let containerall=document.createElement('div')
// document.body.appendChild(containerall);
// console.log(document.body)
// containerall.style.cssText=`

// background-color:gray;
// width:90%;
// height:100vh;


// `
// let hhh=['kkk','gggg','rrrr','eeee','ssss']
// let pars=['ssss','wwww','qqqq','xxxx','aaaa']
// function pp(hhh,pars){






//    //create element
//    let container = document.createElement('div')
// let head = document.createElement('h1')
// let para = document.createElement('p')
// let imgg = document.createElement('img')


//create content &add in element
// let content_h1=document.createTextNode(hhh)
// head.appendChild(content_h1)

// let content_p=document.createTextNode(pars)
// para.appendChild(content_p)

// imgg.src='images/1.jpg'

// imgg.style.width="90%"
// imgg.style.height="100px"

// //add element in any element
// containerall.appendChild(container)
//    container.appendChild(head)
// container.appendChild(para)
// container.appendChild(imgg)

// container.style.cssText=`
// float:left;
// margin-right:5px;
// margin-bottom:5px;
// text-align:center;
// width:150px;
// height:160px;
// background-color:red;


// `
// // console.log(container)




// }


// for(let i=0;i<14;i++){
//    pp(hhh[i],pars[i])
// }


// let i=0
// let btnn = document.getElementById('btn')
// let inp=document.getElementsByTagName('input')[0];

// window.onresize=function(){

//   document.body.style.backgroundColor='red'
//   i++
//   console.log(i+'click')
// }

// btnn.addEventListener('click',function(){

//    btnn.style.backgroundColor='blue'
   
// })



// let btn1=document.getElementById('btn1')
// let btn2=document.getElementById('btn2')
// let btn3=document.getElementById('btn3')
// let d1=document.getElementById('d1')
// let p1=document.getElementById('p1')

// btn1.onclick=function ()
// {
// //   in2.value= in1.value*50;
// d1.after(p1)


 

// }
// btn2.onclick=function ()
// {
// //   in2.value= in1.value*50;
// d1.before(p1)


 

// }
// btn3.onclick=function ()
// {
// //   in2.value= in1.value*50;
// d1.prepend(p1)


 

// }

// // in2.onkeyup=function ()
// // {
// //   in1.value= in2.value/50;

 

// // }


// let open=document.getElementById('open')
// let txt=document.getElementById('txt')
// // let close=document.getElementById('close')
// // let contains=document.getElementById('contains')


// window.onload=function(){
//    txt.focus();
//    open.click();
//    // txt.value='hello'
//    txt.setAttribute('placeholder','test')
// }

// txt.oncontextmenu=function(){
//    this.blur()
// }

// open.onclick=function(){
//    this.style.background='yellow'
   

//       // contains.classList.remove('hide')
//       //  close.classList.remove('hide')
//       //  this.classList.add('hide')


// }

// close.onclick=function(){
//    contains.classList.add('hide')
//    close.classList.add('hide')
//     open.classList.remove('hide')
// }

// // scroll(10,10)
// scrollTo(400,400)

// scrollBy(300,300)

// // let n=document.getElementById('n')

// // window.onscroll=function(){
// //    if(this.scrollY>=400){
// //       n.style.display='block'

// //    }
// //    else{
// //       n.style.display='none'
// //    }
// // }

// // n.onclick=function(){
// // scroll({
// //    right:0,
// //    top:0,
// //    behavior:'smooth'

// // })

// // }

// console.log(screen.width)

// console.log(screen.height)

// console.log(screen.availWidth)

// console.log(screen.availHeight)

// console.log(screen.colorDepth)

// console.log(screen.pixelDepth)

// console.log(screen.orientation.type)

// history.back();
// history.forward();
// let i=0
// // location.assign('http://www.google.com')
// // let t = setInterval(function(){
// //   console.log(i++) 
// //    if(i==4){clearInterval(t)} },1000)

//       localStorage.setItem('name','manal')
//       localStorage.name='samaa'
//       console.log(localStorage.getItem('name'));
//       console.log(localStorage.name)
//       localStorage.number= JSON.stringify(25)
//       localStorage.obj=JSON.stringify({
//          name:'manal',
//          age:32,
//       })

//       console.log(  localStorage.removeItem('obj'))
//       // localStorage.clear()

//       let y=document.getElementById('y')

//       y.onkeyup=function(){
//          sessionStorage.setItem('txt',y.value)
//           localStorage.setItem('txt',y.value)
//       }

//       if(localStorage.length>0){
//         y.value=sessionStorage.getItem('txt')
//          y.value=localStorage.getItem('txt')
    
//       }

//       let red=document.getElementById('red')
//  let green=document.getElementById('green')

//  function hello(color)
//  {
//    document.body.style.background=color;
//    localStorage.setItem('kk',color);
//  }

//  if(localStorage.length>0){
//    document.body.style.background= localStorage.kk;

//  }

let price=document.getElementById('price')
let taxes=document.getElementById('taxes')
let ads=document.getElementById('ads')
let discount=document.getElementById('discount')
let total=document.getElementById('total')
let count=document.getElementById('count')
let category=document.getElementById('category')
let submit=document.getElementById('submit')
let mood='create'
let tmp;
let tt = document.getElementById('tt')

let btn1=document.getElementById('btn1')
let btn2=document.getElementById('btn2')

   let deleted =document.getElementById('deleted')

  let products 

         if(localStorage.product !=null){
      products= JSON.parse(localStorage.getItem('product'))
   }  
   else{
       products=[]
}



  readdata();
  
//  deleted.style.display='block'



// window.onload=readdata();

function gettotal(){
     console.log(typeof ads.value)
   if(price.value !='')
   {
       let result= +price.value + +taxes.value + +ads.value - discount.value
   total.innerText=result;
   console.log(typeof ads.value)
  
    total.style.backgroundColor='green'

   }
   else{
      total.innerText=''
      total.style.background='red'
   }
  
}





submit.onclick=function (){
 
   
   gettotal()
            if(localStorage.product !=null){
      products= JSON.parse(localStorage.getItem('product'))
   }  
   else{
       products=[]
}
 

  

   let newproduct={

   title:title.value,
   price:price.value,
   taxes:taxes.value,
   ads:ads.value,
   discount:discount.value,
   total:total.innerHTML,
   count:count.value,
   category:category.value,

  

   }
   console.log(count.value)

   if(mood==='create'){
     
   
   

   if(count.value>1)
   {
      for(let i=0;i<newproduct.count;i++)
      {
  products.push(newproduct)
      }
   }
   else{
        products.push(newproduct)
   }
}
else{
   products[tmp]=newproduct
   mood='create'
   count.style.display='block'
    submit.innerHTML='create'
   

}
 
 
 
      localStorage.setItem('product',JSON.stringify(products))
   //   console.log(products)
   //    console.log(localStorage.products)

 
   
cleardata();

deleted.style.display='block'




readdata()
 
 
}

if(products.length>0){
 
   deleted.style.display='block'





}





function cleardata()
 {
   title.value='';
    price.value='';
     taxes.value='';
      ads.value='';
       discount.value='';
        total.innerHTML=''; 
        count.value='';
         category.value='';
        
 }





function readdata(){
   gettotal()
//   products=JSON.parse( localStorage.getItem('product'))
   // tt = ""; // 🔑 مهم جدًا
   let table=''
   
   for(let i=0;i<products.length;i++){
     
table+=`<tr>
      <td>${i}</td>
      <td>${products[i].title}</td>
      <td>${products[i].price}</td>
      <td>${products[i].taxes}</td>
      <td>${products[i].ads}</td>
      <td>${products[i].discount}</td>
      <td>${products[i].total}</td>

      <td>${products[i].category}</td>
      <td><button onclick="updatedata(${i})" class="bt1">update</button></td>
     <td><button onclick="deletedata(${i});" class="bt2">delete</button></td>
           
     
      
      </tr>`
     
      //  console.log(table)

   }


tt.innerHTML=table




}



  

  

 


  



function deletedata(i){

   
   
products.splice(i,1);

localStorage.setItem('product',JSON.stringify(products))

readdata()

   



}

// let deleted =document.getElementById('deleted')

deleted.onclick= function (){

products.splice(0,products.length);
console.log(products.length)

localStorage.setItem('product',JSON.stringify(products))

readdata()
   }







// function updatedata(i){
// products[i]=

// localStorage.setItem('product',JSON.stringify(products))

// readdata()


// }




function updatedata(i){
   
   title.value=products[i].title;
   price.value=products[i].price
   taxes.value=products[i].taxes
   ads.value=products[i].ads
   discount.value=products[i].discount
    gettotal();
   count.style.display='none'
   category.value=products[i].category
   submit.innerHTML='update'
   mood='update'
   tmp=i

  
   scrollTo({
      top:0,
      bahavior:'smooth',
      // transition:'1s'
      
   })

}

let searchmood="title"
let mn=document.getElementById('search')

function searchdata(id){
   console.log(id)
   if(id == 'searchtitle'){
      searchmood='title'
      mn.focus();
      mn.value=''
      readdata()
      mn.placeholder = 'search by title';   
     
     
   }
   else{
      searchmood='category'
        mn.focus();
         mn.value=''
      readdata()
        mn.placeholder ='search by category'
   
   }
     

   console.log(searchmood)
   
}


mn.onkeyup=function()
{

   if(searchmood=='title')
    
   {
   for(let i=0;i<products.length;i++){
      // console.log(products.length)
      if( products[i].title.toLowerCase().includes(mn.value.toLowerCase())){

         let table=''
   
   
     
table+=`<tr>
      <td>${i}</td>
      <td>${products[i].title}</td>
      <td>${products[i].price}</td>
      <td>${products[i].taxes}</td>
      <td>${products[i].ads}</td>
      <td>${products[i].discount}</td>
      <td>${products[i].total}</td>
      <td>${products[i].category}</td>
      <td><button onclick="updatedata(${i})" class="bt1">update</button></td>
     <td><button onclick="deletedata(${i});" class="bt2">delete</button></td>
           
     
      
      </tr>`

      tt.innerHTML=table
     
         
      }
   
     
      }
        

        
         
         // console.log(products[i].title)
   }

    else{
          for(let i=0;i<products.length;i++){
      // console.log(products.length)
      if( products[i].category.includes(mn.value.toLowerCase())){

         let table=''
   
   
     
table+=`<tr>
      <td>${i}</td>
      <td>${products[i].title}</td>
      <td>${products[i].price}</td>
      <td>${products[i].taxes}</td>
      <td>${products[i].ads}</td>
      <td>${products[i].discount}</td>
      <td>${products[i].total}</td>
      <td>${products[i].category}</td>
      <td><button onclick="updatedata(${i})" class="bt1">update</button></td>
     <td><button onclick="deletedata(${i});" class="bt2">delete</button></td>
           
     
      
      </tr>`

      tt.innerHTML=table
     
         
      }
     
   
      
   }
}
   


   

}
