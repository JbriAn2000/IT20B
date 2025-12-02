class queue{
     enqueue(element){
        this.rearIndex++;
        this.data[this.rearIndex]=element;
        
    }
    traverse(){
        let output = "";
        for(let i = this.frontIndex; i <= this.rearIndex; i++){
             output += this.data[i]+ "";
        }
        return output;
    }
    is_empty(){
        return this.frontIndex > this.rearIndex;
    }
    front(){
        //correction statement
        if(this.is_empty()) return null;
        return this.data[this.frontIndex];
    }
    size(){
        return this.rearIndex - this.frontIndex +1;
    }
    dequeue(){
        //correction statement
        if(this.is_empty()) return null;

        const value = this.data[this.frontIndex];
        delete this.data[]
        this.frontIndex++;
        return value;
    }
}
let queue = new queue();
console.log(queue.is_empty());
queue.enqueue(4);
console.log("The current queue size is:" + queue.size());
queue.enqueue(2);
console.log("The current queue size is:" + queue.size());
queue.enqueue(3);
console.log("The current queue size is:" + queue.size());
console.log(queue1.dequeue()+ "has been dequeued, the new front is" + queue.front() );
console.log(queue1.dequeue()+ "has been dequeued, the new front is" + queue.front());
console.log(queue1.dequeue()+ "has been dequeued, the new front is" + queue.front());
console.log(queue1.dequeue()+ "has been dequeued, the new front is" + queue.front());