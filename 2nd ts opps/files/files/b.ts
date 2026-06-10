import {demo} from './a';

export class hello extends demo
{
    show21()
    {
        console.log("hello class 2")
    }
}

let obj=new hello
obj.show()
obj.show21()
