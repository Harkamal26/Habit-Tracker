document.addEventListener('DOMContentLoaded',()=>{

const btn = document.getElementById('button');
const input_f = document.getElementById('input');
const progress_chart = document.querySelector('.section1_chart');
const sec2 = document.querySelector('.section2');

function updateDays(newDiv){
    const arr = [];
    const sunday = document.createElement('div');
    sunday.classList.add('days');
    sunday.innerHTML = 'S';
    arr.push(sunday);

    const monday = document.createElement('div');
    monday.classList.add('days');
    monday.innerHTML = 'M';
    arr.push(monday);

    const tuesday = document.createElement('div');
    tuesday.classList.add('days');
    tuesday.innerHTML = 'T';
    arr.push(tuesday);

    const wednesday = document.createElement('div');
    wednesday.classList.add('days');
    wednesday.innerHTML = 'W';
    arr.push(wednesday);

    const thursday = document.createElement('div');
    thursday.classList.add('days');
    thursday.innerHTML = 'T';
    arr.push(thursday);

    const friday = document.createElement('div');
    friday.classList.add('days');
    friday.innerHTML = 'F';
    arr.push(friday);

    const saturday = document.createElement('div');
    saturday.classList.add('days');
    saturday.innerHTML  = 'S';
    arr.push(saturday);


    const days_container = document.createElement('div');
    days_container.classList.add('days_container');
    for(let i = 0;i<arr.length;i++){
        days_container.appendChild(arr[i]);
    }
    newDiv.insertAdjacentElement('afterbegin',days_container);   
}

function updateProgressContainer(main_container,data){
    
    //main_container
    const newDiv = document.createElement('div');
    newDiv.classList.add('newDiv');
    updateDays(newDiv);

    //progress-container
    const progress_container = document.createElement('div');
    progress_container.classList.add('progress_container');
    //progress_bar
    const progress_bar = document.createElement('div');
    progress_bar.classList.add('progress_bar');
    progress_container.appendChild(progress_bar);

    //progress_teller
    const progress_teller = document.createElement('div');
    progress_teller.classList.add('progress_teller');
    //progress
    const progress = document.createElement('div');
    progress.classList.add('progress');
    progress.appendChild(progress_container);
    progress.appendChild(progress_teller);
    newDiv.insertAdjacentElement('beforeend',progress);    


    const habit = document.createElement('div');
    habit.classList.add('habit');
    habit.innerHTML = data;
    const remBtn = document.createElement('div');
    remBtn.classList.add('remBtn');
    remBtn.innerHTML  = '-';
    const edit = document.createElement('div');
    edit.classList.add('edit');
    edit.textContent = 'edit';
    
    const editHabit = document.createElement('input');
    editHabit.classList.add('editHabit');
    const done = document.createElement('div');
    done.classList.add('done');
    done.textContent = 'done';


    main_container.appendChild(newDiv);
    main_container.appendChild(habit);
    main_container.appendChild(editHabit);
    main_container.appendChild(remBtn);
    main_container.appendChild(done);
    main_container.appendChild(edit);   
}

//updation of progress bar
function updateProgressBar(main_container){
    let totalCount = Number(main_container.dataset.total);
    let count = Number(main_container.dataset.count);
    console.log(count)
    const totalPercentage = (count/totalCount)*100;
    const progress_bar = main_container.querySelector('.progress_bar');
    progress_bar.style.cssText = `width: ${totalPercentage}%`;
    let progress_teller = main_container.querySelector('.progress_teller');
    progress_teller.textContent = `${(count)}/${totalCount}`
}

const freq = document.getElementById('freq');
freq.addEventListener('change',()=>{
    const regular = document.getElementById('regular');
    if(freq.value === 'daily'){
        regular.style.cssText = 'display: block; width: 4rem;';
    }else{
        regular.style.cssText = 'display: none;';
    }
})        

   
let arr = [];
//main button after input
btn.addEventListener('click',()=>{
    const data = input_f.value;
    
    if(data === ""){
        alert('not data typed');
        return;
    }
    if(arr.includes(data)){
        alert('already exits');
        return;
    }
    if(freq.value === 'daily' && (regular.value ==='0' || regular.value === '')){
        alert('type regular value');
        return;
    }
    if(freq.value === 'daily' && regular.value > '7'){
        alert('more than the range');
        return;
    }
    console.log('data: ',data);
    const main_container = document.createElement('div');
    main_container.classList.add('main_container');
    main_container.dataset.count = 0;
    if(freq.value === 'daily'){
    main_container.dataset.total = Number(document.getElementById('regular').value);
    }
    else{
        main_container.dataset.total = 7;
    }
    updateProgressContainer(main_container,data);
    sec2.insertAdjacentElement('afterbegin',main_container);
    arr.push(data);
    updateProgressBar(main_container);

//editing
main_container.addEventListener('click',(e)=>{
    if(e.target.textContent === 'edit'){
        // const main = e.target.closest('.main_container');
        // const habit = main.querySelector('.habit')
        // const editHabit = document.createElement('input');
        // editHabit.type = 'text';
        // editHabit.placeholder = "add new habit";

        // editHabit.classList.add('editHabit');
        // // console.log(habit.textContent)
        // // habit. = editHabit;
        const main = e.target.closest('.main_container');
        const habit = main.querySelector('.habit');
        habit.style.cssText = 'display: none';
        const prevData = habit.textContent;
        const editHabit = main.querySelector('.editHabit');
        editHabit.style.cssText = 'display: block';
        const remBtn = main.querySelector('.remBtn');
        console.log(remBtn)
        remBtn.style.cssText = 'display: none';
        const done = main.querySelector('.done');
        done.style.cssText = 'display: flex';
        arr = arr.filter(item => item !== prevData);
        

main_container.addEventListener('click',(e)=>{
    if(e.target.textContent === 'done'){
        let val = editHabit.value;
        console.log(val);
        habit.textContent = val;
        editHabit.style.cssText = 'display: none';
        done.style.cssText = 'display: none';
        habit.style.cssText = 'display: flex';
        remBtn.style.cssText = 'display: flex';
        arr.push(val);
    }
})
        
    }
})


//for toggling
main_container.addEventListener('click',(e)=>{
    let cntt = 0;
    if(e.target.classList.contains('days')){
        const isActive = e.target.classList.toggle('active-day');
        let cnt = Number(main_container.dataset.count);
        let total = Number(main_container.dataset.total)
        if(isActive){
            cnt++;
            cntt = cnt;
        }
        else{
            cnt--;
            cntt = cnt;
        }
        main_container.dataset.count = cnt ;
    }
   
    updateProgressBar(main_container);
    
    if((cntt === Number(main_container.dataset.total)) ){
        const congr_container = document.createElement('div');
        congr_container.classList.add('congr_container');
        // congr_container.style.cssText = 'display: flex; justfiy-content: center; align-items: center;  font-size: xx-large; font-weight: bold; height: 300px; width: 80%; box-shadow: 2px 2px 4px black; border-radius20px; border: 2px solid black;   background: linear-gradient(135deg, #f7c8e0,#c3dafe,#e5e5e5)';
        const congr = document.createElement('div');
        congr.innerHTML = 'Congratulations!! You were consistent this week🥳';
        congr_container.appendChild(congr);
        console.log(congr)
        const newDiv = e.target.closest('.newDiv');
        const taskDiv = e.target.closest('.main_container');
        newDiv.textContent = congr_container.textContent
        console.log(taskDiv.textContent)
        // e.target.closest('.remBtn').style.cssText = 'display: none';
        // e.target.closest('.habit').style.cssText ='display: none';
        const task = main_container.querySelector('.habit');
        arr = arr.filter(item => item!== task.textContent)
        console.log(task.textContent)
        task.style.cssText = 'display: none';
        const remBtn = main_container.querySelector('.remBtn');
        remBtn.style.cssText = 'display: none';
        setInterval(()=>{
            main_container.remove();
        },2000);
    }
})
})


//for removing
sec2.addEventListener('click',(e)=>{
    if(e.target.textContent === '-'){
       const taskDiv = e.target.closest('.main_container');
       const newData = taskDiv.querySelector('.habit').textContent;
       arr = arr.filter(item => item!==newData)
       taskDiv.remove()
    }

})


//dom
})
