document.getElementById('btn-update-title').addEventListener('click',function(){
    // console.log('btnclicked');
    const pageTitleElement = document.getElementById('page-title');
    // console.log(pageTitleElement)
    pageTitleElement.innerText = 'Prionta Saha the boss'
})

document.getElementById('btn-login').addEventListener('click',function(){
    const userInfoElement = document.getElementById('user-info');
    userInfoElement.innerText ='user log in successfully'
})

document.getElementById('btn-update').addEventListener('click',function(){
    const nameInput = document.getElementById('input-name');
    console.log(nameInput);
    const name = nameInput.value;
    console.log('name',name);

    const nameP = document.getElementById('name');
    nameP.innerText = name;
    
})

// For comment box 

document.getElementById('btn-post-comment').addEventListener('click',function(){
    
    const commentTextBox =document.getElementById('comment-text-box');
    
    const newComment = commentTextBox.value;
    

    const commentContainer = document.getElementById('comment-container');
    console.log(commentContainer);

    const commentElement =document.createElement('p');
    commentElement.classList.add('comment')
    commentElement.innerText=newComment

    commentContainer.appendChild(commentElement);

    commentTextBox.value = '';
})