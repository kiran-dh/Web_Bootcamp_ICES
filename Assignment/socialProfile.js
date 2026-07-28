const read = require("readline-sync")
let data= {
    "fullName": "Kiran Dhungana",
    "email": "dhunganaKiran123@gail.com",
    "numberOfLike": 100,
    "comments": ["x", "y", "z"],
    "bookmarks": false,
    "friendsName": ["xyz", "abc"]
}

const display =()=>{
    console.log(data)
    return
}

const like = ()=>{
    data.numberOfLike++
    display();
    return
}

const profileEdit=()=>{
    const newName =read.question("Enter ur new name :")
    const newEmail =read.question("Enter ur new Email :")
    const newData={
        ...data,
        fullName:newName,
        email:newEmail
    }
    data =newData
    display()
    return
}

const commentsEdit =()=>{
    const decision =read.question("Do u want to add comment or delete comment (add/del) :")
    
    if(decision=="add"){
        const toAddComment =read.question("enter a new comment :")
        data={
            ...data,
            comments:[...data.comments,toAddComment]
        }
        display()
        return
    } 
    
    else if(decision=="del"){
        const toDeleteComment =read.question("enter the comment u want to delete :")
        const newComments =data.comments.filter(comment=>{
            return comment.toLocaleLowerCase() != toDeleteComment.toLocaleLowerCase()
        })
        data.comments=newComments
        display()
        return
    } 
    
    else{
        console.log("please enter (add) to add comment and (del) to delete comment")
    }
}

const friend =()=>{
    const decision =read.question("Do u want to add friends or delete friends (add/del) :")
    
    if(decision=="add"){
        const toAddfriend =read.question("enter the name of new friend :")
        data={
            ...data,
            friendsName:[...data.friendsName,toAddfriend]
        }
        display()
        return
    } 
    
    else if(decision=="del"){
        const toDeleteFriend =read.question("enter the name of friend u want to delete :")
        const newFriends =data.friendsName.filter(friend=>{
            return friend.toLocaleLowerCase() != toDeleteFriend.toLocaleLowerCase()
        })
        data.friendsName=newFriends
        display()
        return
    } 
    
    else{
        console.log("please enter (add) to add friends and (del) to delete friends")
        return
    }
}

const bookmark=()=>{
    data.bookmarks=!data.bookmarks
    display()
    return;
}


let answer="y";

while(answer.toLowerCase()==="y"){

    const method=read.question(
        "Enter method ( like / profile / comment / friend / bookmark ): "
    );

    switch(method.toLowerCase()){
        case"like":
            like();
            break;

        case"profile":
            profileEdit()
            break;

        case"comment":
            commentsEdit()
            break;

        case"friend":
            friend()
            break;

        case"bookmark":
            bookmark();
            break;

        default:
            console.log("Please enter a valid method.");
    }
    answer=read.question("Do you want to continue (Y/N)? ");
}