import React from 'react'
import Navber from '@/Components/Navbar';
function Home(props) {
  const { title, msg, pithas, students } = props;
  return (
    <>
    <Navbar />
    <br />
    <h1>Hello</h1> 
     {title}
   {console.log(props)} 
   {/* <div className="">{props.title}</div>
   <div className="">{props.msg}</div>
   */}
   <ul>
    {props.pithas?.map((x) => (
       <li>{x} </li>
    ))}
      </ul>
      

   
    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque aliquam cum, sequi accusamus delectus animi fuga voluptatum, reiciendis nam voluptas tenetur quas soluta in! Molestias ipsam recusandae a rerum corporis!</p>

    <table border="1" style={{ borderCollapse: 'collapse', width: '50%' }}>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>email</th>
          <th>address</th>
          </tr>
        {props.students?.map((student) => (
          <tr key={student.id}>
            <td>{student.id}</td>
            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.address}</td>
          </tr>
        ))}
      </table>
    </>
  );
}


export default Home;
