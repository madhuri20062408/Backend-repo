// here we give parameter and call the fnext function and its parameter
//function getUserDetails(id,callback){
//     console.log("User's ID:",id);
//     callback("23A91")
// }
// function getUserSubj(Userroll,callback){
//     console.log("User's RollNo:",Userroll);
//     callback("eng-1")
// }
// function getUserMarks(UserSub){
//     console.log("User's Subj:",UserSub);
// }
// getUserDetails("123",function(Userroll){
//     getUserSubj(Userroll,function(UserSub){
//         getUserMarks(UserSub)
//     })
// });

function email(eid,Username){
    console.log("Enterd Email:",eid);
    Username({usid:"342"})
}
function username(usid,getLogin){
    console.log("User's ID:",usid)
    getLogin("Login successful")
}
function getLogin(Login,Home){
    console.log({Login});
    Home("Welcome to home Page")
}
function homepage(home){
    console.log({home})
}
email("123@",function(usid){
    username(usid,function(Login){
        getLogin(Login,function(home){
            homepage(home)
        })
    })
});

