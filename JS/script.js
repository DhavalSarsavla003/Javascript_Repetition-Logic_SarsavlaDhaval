let i, j, k = 1, sum = 0,o_sum=0,e_sum=0;

// 1 to 10
while(k<=10)
{
    document.write("I = "+k + "<br/>");
    k++;
    sum=sum+k;
}

document.write("<br/>");
document.write("The Sum Of 1 To 10 Is => " + sum +"<br/>");


//The Sum Of Odd Number 
document.write("<br/>");

let l=1;
while(l<=20)
{
    if(l%2==1)
    {
        document.write("Number Odd Is => " + l +"<br/>");
        o_sum =o_sum+l;
    }
    l++;
}
document.write("<br/>");
document.write("The Sum Of Odd Number Is => " + o_sum +"<br/>");
document.write("<br/>");

let e=1;
while(e<=20)
{
    if(e%2==0)
    {
        document.write("Number Even Is => " + e +"<br/>");
        e_sum =e_sum+e;
    }
    e++;
}
document.write("<br/>");
document.write("The Sum Of Even Number Is => " + e_sum +"<br/>");
document.write("<br/>");

//1
//1 2 
//1 2 3 
//1 2 3 4
//1 2 3 4 5



for (i = 1; i <= 5; i++) {
    for (j = 1; j <= i; j++) {
        document.write(j + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");

//1
//2 1 
//3 2 1
//4 3 2 1 
//5 4 3 2 1 


for (i = 1; i <= 5; i++) {
    for (j = i; j >= 1; j--) {
        document.write(j + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
// 1
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5 5

for (i = 1; i <= 5; i++) {
    for (j = 1; j <= i; j++) {
        document.write(i + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
// 5
// 5 4
// 5 4 3
// 5 4 3 2
// 5 4 3 2 1

for (i = 5; i >= 1; i--) {
    for (j = 5; j >= i; j--) {
        document.write(j + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
// 5
// 4 5
// 3 4 5
// 2 3 4 5
// 1 2 3 4 5

for (i = 5; i >= 1; i--) {
    for (j = i; j <= 5; j++) {
        document.write(j + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
// 5
// 4 4 
// 3 3 3
// 2 2 2 2
// 1 1 1 1 1

for (i = 5; i >= 1; i--) {
    for (j = i; j <= 5; j++) {
        document.write(i + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
//1 2 3 4 5
//1 2 3 4
//1 2 3
//1 2
//1

for (i = 5; i >= 1; i--) {
    for (j = 1; j <= i; j++) {
        document.write(j + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
//1 2 3 4 5
//2 3 4 5
//3 4 5
//4 5
//5

for (i = 1; i <= 5; i++) {
    for (j = i; j <= 5; j++) {
        document.write(j + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
//1 1 1 1 1
//2 2 2 2 
//3 3 3 
//4 4
//5

for (i = 1; i <= 5; i++) {
    for (j = i; j <= 5; j++) {
        document.write(i + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
//5 4 3 2 1
//5 4 3 2 
//5 4 3 
//5 4
//5

for (i = 5; i >= 1; i--) {
    for (j = 5; j >= i; j--) {
        document.write(j + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
//5 4 3 2 1
//4 3 2 1 
//3 2 1
//2 1
//1

for (i = 5; i >= 1; i--) {
    for (j = i; j >= 1; j--) {
        document.write(j + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
//5 5 5 5 5
//4 4 4 4 
//3 3 3
//2 2
//1

for (i = 5; i >= 1; i--) {
    for (j = i; j >= 1; j--) {
        document.write(i + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");

// *
// * *
// * * *
// * * * *
// * * * * *

for (i = 5; i >= 1; i--) {
    for (j = i; j <= 5; j++) {
        document.write("* " + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");
//* * * * *
//* * * *
//* * *
//* *
//*

for (i = 5; i >= 1; i--) {
    for (j = i; j >= 1; j--) {
        document.write("* " + " ");
    }
    document.write("<br/>");
}

document.write("<br/>");

// 1
// 0 1
// 1 0 1
// 0 1 0 1
// 1 0 1 0 1

for (i = 5; i >= 1; i--) {
    for (j = i; j <= 5; j++) {
        if (j % 2 == 0) {
            document.write("0 " + " ");
        } else {
            document.write("1 " + " ");
        }
    }
    document.write("<br/>");
}

document.write("<br/>");

// 1 0 1 0 1
// 0 1 0 1
// 1 0 1
// 0 1
// 1


for (i = 5; i >= 1; i--) {
    for (j = i; j >= 1; j--) {
        if (j % 2 == 0) {
            document.write("0 " + " ");
        } else {
            document.write("1 " + " ");
        }
    }
    document.write("<br/>");
}
document.write("<br/>");

//1 
//1 0
//1 0 1
//1 0 1 0 
//1 0 1 0 1


for (i = 1; i <= 5; i++) {
    for (j = 1; j <= i; j++) {
        if (j % 2 == 0) {
            document.write("0 " + " ");
        } else {
            document.write("1 " + " ");
        }
    }
    document.write("<br/>");
}

document.write("<br/>");

//0
//0 1 
//0 1 0 
//0 1 0 1  
//0 1 0 1 0


for (i = 1; i <= 5; i++) {
    for (j = 1; j <= i; j++) {
        if (j % 2 == 0) {
            document.write("1 " + " ");
        } else {
            document.write("0 " + " ");
        }
    }
    document.write("<br/>");
}

document.write("<br/>");

//1
//2 3 
//4 5 6 
//7 8 9 10  
//11 12 13 14 15


for (i = 1; i <= 5; i++) {
    for (j = 1; j <= i; j++) {
        document.write(k + " ");
        k++;
    }
    document.write("<br/>");
}
document.write("<br/>");

// -
// | - 
// - | - 
// | - | -  
// - | - | -


for (i = 5; i >= 1; i--) {
    for (j = i; j <= 5; j++) {
        if(j%2==0)
        {
            document.write("| " + " ");
        }else{

            document.write("- " + " ");
        }
    }
    document.write("<br/>");
}

document.write("<br/>");