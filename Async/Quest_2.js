let uiTeam=[5,6,7,8];
let flutterTeam=[1,2,3,4];

function showMenu(){
    console.log(uiTeam);
    console.log(flutterTeam);
    merged=[...uiTeam,...flutterTeam];
    console.log(merged);
}

function display(teamType,option)
{
    switch (teamType){
    case 1:
        console.log("UI TEAM");
        console.log(uiTeam);
        break;
    case 2:
        console.log("Flutter TEAM");
        console.log(flutterTeam);
        break;
    case 3:
        console.log("Merged team");
        showMenu();
        break;
    default:
        console.log("Invalid choice");
    }
   
}

display(1,"anything");
display(2,"anything");

display(3,"anything");
display(4,"anything");


