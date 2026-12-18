- combines the JS with HTML into single writing format file
- with return, there can only be direct child, i.e. all items are wrapped into a div
- Or wrap the HTML via fragment <>   </>
- close every tag by self closing tag <br/>
- HTML: onclick, tabindex, readonly
  JSX: onClick, tabIndex, readOnly
- JSX can contain expressions
  ```jsx
  const name = "Ali";
  <h1>Hello {name}</h1>
  ```
  - JSX styling is by ClassName attribute
  - JSX comment {/* comment*/}
---
Part2:
- Conditional Rendering
```jsx
function App() {
  const isLoggedIn = true;

  if (isLoggedIn) {
    return <h1>Welcome</h1>;
  }

  return <h1>Please Login</h1>;
}
export default App;
```
- Conditional Statement
```jsx
function App() {
  const isLoggedIn = true;

  if (isLoggedIn) {
    return <h1>Welcome</h1>;
  }

  return <h1>Please Login</h1>;
}
export default App;

```
- logical AND for condition, this will display the latter HTML only if the condition is ture
  ```jsx
  {isTeacher && <p>Teacher Mode</p>}
  ```
- React fragment can be by` <> </> `or `<React.Fragment> </React.Fragment>`
- Rendering lists
  ```jsx
  const fruits = [...fruitsList];
  return (
  <>
	  <ul>
		  {fruits.map((fruit, index) =>(
			  <li key={index}>{fruit}</li>
		  ))}
	  </ul>
  </>
  );
  ```
  - in lists in jsx, each list item should have a unique index
- 