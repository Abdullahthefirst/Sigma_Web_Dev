- props stand for properties -> They are arguments to component passed as attribute during call.
- props are used to pass data from one `component` to another : parent -> Child 
- It follows one-way data flow
- ia prop used
  ```jsx
  function Student(props){
	  return <h2> Name: {props.anyKey}, {props.key2} </h2>
  }
  export default Student;
  ```
  - the props will be  called as
  - ```jsx
    import Student ...
    <Student anyKey="Ali" key2={12}/>
    ```
- The props is an object, and can be made to have any key by sending the attribute value in call , ==number to be braced==
- multiple props keys can be passed as well, in call, they are space seperated
- props data types: book, array, object, function, JSX
- If an object with keys is passed to function, the argument of function can be written as ==func({key1, key2, key3})==, to avoid writing object name again and again, and getting the values directly
- props can be given default value in component definition
- props are read only value, they can't be updated from child component
- if we want to change data, we have to use states.
---
Part 2:
- 