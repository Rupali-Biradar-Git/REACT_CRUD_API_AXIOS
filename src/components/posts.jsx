import { useEffect, useState } from "react";
import { getPost } from "../api/PostApi";
import { deletePost } from "../api/PostApi";
import "../App.css";
import { Form } from "./Form";

export const Posts = () => {
  const [data, setData] = useState([]);
  const [updateDataApi, setUpdateDataApi] = useState({});

  const getPostData = async () => {
    const res = await getPost();
    console.log(res);
    setData(res.data);
  };

  useEffect(() => {
    getPostData();
  }, []);

  //   function to delete post

  const handleDeletePost = async (id) => {
    try {
      const res = await deletePost(id);
      if (res.status === 200) {
        const newUpdatedPosts = data.filter((curPost) => {
          return curPost.id !== id;
        });
        setData(newUpdatedPosts);
      } else {
        console.log("Failed to delete the post: ", res.status);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Handle Update Post

  const handleUpdatePost = (curEle) => setUpdateDataApi(curEle);

  return (
    <>
      <section className="section-form">
        <Form
          data={data}
          setData={setData}
          updateDataApi={updateDataApi}
          setUpdateDataApi={setUpdateDataApi}
        />
      </section>
      <section className="section-post">
        <ol>
          {data.map((curEle) => {
            const { id, body, title } = curEle;
            return (
              <li key={id}>
                <p>Title: {title}</p>
                <p>Description: {body}</p>
                <button onClick={() => handleUpdatePost(curEle)}>Edit</button>
                <button
                  className="btn-delete"
                  onClick={() => handleDeletePost(id)}
                >
                  Delete
                </button>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
};
