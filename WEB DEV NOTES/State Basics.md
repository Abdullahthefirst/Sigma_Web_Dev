- we have to use use state feature of react to manipulate dom original, because react uses virtual dom
- `import {useState} from "react";`
- `const [count, setCount] = useState(0);`
- count is the variable starting initialized by 0, and setCount is the function for manipulating count
- `onClick= {()=>{ setCount(count + 1)} } `
- The role of useState is to ensure change of virtual dom, and hence actual dom, after the count variable has been changed by useState provided setter function
- camel case is used for setter from useState
- onChange takes function, whose argument recieves `e`, the event, and you can do `e.target.value`, incase of event from input tag.
- onChange doesn't require clicking like submit
- basic count is implemented as
  ```jsx
  function Counter(){
	const [count, setCount] = useState(0);
	return <> <h2>{count}<h2/>
	<button onClick={()=>setCount(count + 1)}>+<button/>
	<button onClick={()=>setCount(count - 1)}>-<button/>
	<button onClick={()=>setCount(0)}>Reset<button/>
  }
  </>
  ```
