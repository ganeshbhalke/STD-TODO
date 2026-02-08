
const cl = console.log;

const stdcontainer=document.getElementById('stdcontainer')
const stdForm=document.getElementById('stdForm')
const fname=document.getElementById('fname')
const lname=document.getElementById('lname')
const email=document.getElementById('email')
const contact=document.getElementById('contact')
const addStdBtn=document.getElementById('addStdBtn')
const updateStdBtn=document.getElementById('updateStdBtn')

const stdArr=[

{
    fname:'ganesh',
	lname:'bhalke',
	email:'ganesh75@gmail.com',
	contact:'9322917510',
	stdId:'13n75g-749b-90gn'
},
{
	fname:'vishnu',
	lname:'jirge',
	email:'vishnu39@gmail.com',
	contact:'3909756489',
	stdId:'27n39g-740b-90v0'
},
{
	fname:'kapil',
	lname:'suree',
	email:'kapil12@gmail.com',
	contact:'9234974610',
	stdId:'03k15v-939dd-34kh'
},
{
    fname: 'rohit',
    lname: 'patil',
    email: 'rohit21@gmail.com',
    contact: '9876543210',
    stdId: '45r21p-112a-88rt'
  },
  {
    fname: 'sachin',
    lname: 'kadam',
    email: 'sachin08@gmail.com',
    contact: '9123456789',
    stdId: '08s77k-663b-21sk'
  },
]



function createTr(arr){
	let result="";
	arr.forEach((ele,i)=>{
		result +=`
		<tr id="${ele.stdId}">
		<td>${i+1}</td>
		<td>${ele.fname}</td>
		<td>${ele.lname}</td>
		<td>${ele.email}</td>
		<td>${ele.contact}</td>
			 <td>
	 <i  class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
	 </td>
	<td>
	<i  class="fa-solid fa-trash text-danger" onclick="onRemove(this)"></i>
	</td>
	</tr>
	`
	});
	stdcontainer.innerHTML=result;
}
createTr(stdArr)
// stdForm.reset()



const onRemove=(ele)=>{
	let REMOVE_ID=ele.closest('tr').id 
	cl(REMOVE_ID)
	let conformation=confirm(`Are you sure you want to  removed student deta and id ${REMOVE_ID}`)
	if(conformation){
		
		let gana=stdArr.find(t => t.stdId === REMOVE_ID)
      cl(gana)
      
    stdArr.splice(gana,1)
ele.closest('tr').remove()	

Swal.fire({
	title:"Thank You for Removeed successfully!!!👍",
	icon:"success",
	timer:1500
})
	}
}


let EDIT_ID="";
const onEdit=(ele)=>{
	EDIT_ID=ele.closest('tr').id
	cl(EDIT_ID)
	
	let ganaindex=stdArr.find(t => t.stdId === EDIT_ID)
	cl(ganaindex)
	
	fname.value=ganaindex.fname
	lname.value=ganaindex.lname
	email.value=ganaindex.email
  contact.value=ganaindex.contact
	
	addStdBtn.classList.add('d-none')
	updateStdBtn.classList.remove('d-none')
}

function onStdupdate(ele){
	let UPDATE_TODO={
		fname:fname.value,
 	    lname:lname.value,
        email:email.value,
        contact:contact.value,
		stdId:EDIT_ID
		  
	}
	stdForm.reset()
	let todobhai=stdArr.findIndex(t => t.stdId === EDIT_ID)
	
	stdArr[todobhai]=UPDATE_TODO
	let tr=[...document.getElementById(EDIT_ID).children]
	tr[1].innerText=`${UPDATE_TODO.fname} ${UPDATE_TODO.lname}`
	tr[2].innerText=UPDATE_TODO.email;
	tr[3].innerText=UPDATE_TODO.contact;
	
	addStdBtn.classList.remove('d-none')
	updateStdBtn.classList.add('d-none')
	
	Swal.fire({
	title:"Thank You for Updated successfully!!! 😊",
	icon:"success",
	timer:1500
})
	
}
stdForm.reset()



function onStdAdd(eve){
	eve.preventDefault()
	// cl(eve)
	let stdobj={
		fname:fname.value,
		lname:lname.value,
		email:email.value,
		contact:contact.value,
		stdId:Date.now().toString()
	}
	stdForm.reset()
	stdArr.push(stdobj)
	
	let tr=document.createElement('tr');
	tr.id=stdobj.stdId
	
	tr.innerHTML=`
	 <td>${stdArr.length}</td>
	 <td>${stdobj.fname}</td>
	 <td>${stdobj.lname}</td>
	 <td>${stdobj.email}</td>
	 <td>${stdobj.contact}</td>
	 <td>
	 <i class="fa-solid fa-pen-to-square text-success" onclick="onEdit(this)"></i>
	 </td>
	<td>
	<i class="fa-solid fa-trash text-danger" onclick="onRemove(this)"></i>
	</td>
	`;
	stdcontainer.append(tr)
	stdForm.reset()
}






updateStdBtn.addEventListener('click',onStdupdate)
stdForm.addEventListener('submit',onStdAdd)



