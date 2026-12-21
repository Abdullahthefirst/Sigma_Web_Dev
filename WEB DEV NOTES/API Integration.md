- API is application programming interface
- inside the function given in useEffect(), you can define an async function relating to API calls, and then call it there
- ```jsx
  useEffect(()=>{
    async function fetchUsers()=>{
	  try{
	    const res = await fetch();
	    if(!res.ok) throw new Error("Failed to fetch);
	    data = await res.json();
	    setUsers(data)
	  } catch(err){
	    setError(err.message);
	  } finally{
	    setLoading(false);
	  }
    }
    fetchUsers();
  }, [])
  //if(loading) if(error) -> such multiple return statements
  ```
- from catch(err) -> err.message gives the error message
- instead of `fetch` function, we can use `axios`, 
  `npm i axios`
  `import axios from "axios";`
- with axios
  ```jsx
  res = await axios.get();
  setUsers(res.data)
  ```
- in `axios`, we use `axios.get()`, and it directly returns an object which contains ready json in `res.data`
- 