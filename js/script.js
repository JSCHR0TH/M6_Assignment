// DATE: 24-Mar-2026
// AUTHOR: Jana Schroth
// APPLICATION: Employee Management System
// USE:


/*
// VARIABLES

let id
let name
let ext
let email
let department
let submit

//HELPER FUNCTION TO GET ELEMENTS FROM DOM - OPTION 1
const $ = (id) => document.getElementById (id)

id          = $('id')
name        = $('name')
ext         = $('ext')
email       = $('email')
department  = $('department')
submit      = $('submit')
*/


//GET ELEMENTS FROM DOM - OPTION 2

let id          = document.getElementById('id')
let name        = document.getElementById('name')
let ext         = document.getElementById('ext')
let email       = document.getElementById('email')
let department  = document.getElementById('department')
let submit      = document.getElementById('submit')

submit.addEventListener('click', (e) =>{
    e.preventDefault()

    console.log(`ID: ${id.value}`)
    console.log(`Name: ${name.value}`)
    console.log(`Extension: ${ext.value}`)
    console.log(`Email: ${email.value}`)
    console.log(`Department: ${department.value}`)
})