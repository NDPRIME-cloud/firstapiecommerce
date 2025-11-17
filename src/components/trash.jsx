const [mockData, setMockData] = useState([
    {
      id: 1,
      title: "Nigeria Independence",
      body: "Nigeria got independence in october 1960",
    },
    {
      id: 2,
      title: "React js tutorial",
      body: "Learn REact",
    },
  ]);
    const getAllPosts = async () => {
      console.log("test");
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
        console.log(res);
  
        // setMockData(res?.data)
      } catch (errro) {
      } finally {
      }
    };
  
      const getSinglePost = async () => {
      console.log("test");
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/posts/1");
        console.log(res);
  
        // setMockData(res?.data)
      } catch (errro) {
      } finally {
      }
    };
  
    useEffect(() => {
      getAllPosts();
      console.log("mounted");
    }, []);
      {mockData.map((item) => (
            <div key={item.id}>
              <h2>
                <strong>{item.title}</strong>{" "}
              </h2>
              <p>{item.body}</p>
            </div>
          ))}