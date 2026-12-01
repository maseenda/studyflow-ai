const goal=document.getElementById('goal'), goalView=document.getElementById('goalView'), task=document.getElementById('task'), tasks=document.getElementById('tasks');
let items=JSON.parse(localStorage.getItem('sf_tasks')||'[]');
goal.value=localStorage.getItem('sf_goal')||''; goalView.textContent=goal.value?`현재 목표: ${goal.value}`:'';
function render(){tasks.innerHTML='';items.forEach((x,i)=>{let li=document.createElement('li');let cb=document.createElement('input');cb.type='checkbox';cb.checked=x.done;cb.onchange=()=>{items[i].done=cb.checked;persist()};let span=document.createElement('span');span.textContent=x.text;span.style.textDecoration=x.done?'line-through':'none';let del=document.createElement('button');del.textContent='삭제';del.onclick=()=>{items.splice(i,1);persist()};li.append(cb,span,del);tasks.append(li)})}
function persist(){localStorage.setItem('sf_tasks',JSON.stringify(items));render()}
document.getElementById('saveGoal').onclick=()=>{localStorage.setItem('sf_goal',goal.value);goalView.textContent=goal.value?`현재 목표: ${goal.value}`:''};
document.getElementById('addTask').onclick=()=>{if(task.value.trim()){items.push({text:task.value.trim(),done:false});task.value='';persist()}};
task.addEventListener('keydown',e=>{if(e.key==='Enter')document.getElementById('addTask').click()});render();