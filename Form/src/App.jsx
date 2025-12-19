import { useState } from "react";
import "./App.css";

function App() {
  const [formData,setFormData] = useState({
      firstname: "",
      lastname : "",
      email : "",
      country: "India",
      streetaddress: "",
      city : "",
      state: "",
      postalcode:"",
      comment : false,
      candidate: false,
      offers: false,
      pushNotifications : ""
    })

    function changeHandler(event){
      const {name,value,checked,type} = event.target;
      setFormData ((prev) => ({...prev,[name] : value}))
    }

    function submitHandler(event){
      event.preventDefault();
      console.log(formData);
    }
  return (
   <div className="flex flex-col items-center">
    <form onSubmit={submitHandler}>
     <label htmlFor="firstname">Firstname</label>
      <br/>
      <input 
      type="text"
      name="firstname"
      id="firstname"
      placeholder="Ayushi"
      value={formData.firstname}
      onChange={changeHandler} 
      className="outline"/>
      <br/>
      <label htmlFor="lastname">Lastname</label>
      <br/>
      <input 
      type="text"
      name="lastname"
      id="lastname"
      placeholder="singh"
      value={formData.lastname}
      onChange={changeHandler} 
      className="outline"/>
      <br/>
      <label htmlFor="email">Email</label>
      <br/>
      <input 
      type="text"
      name="email"
      id="email"
      placeholder="abc@gmail.com"
      value={formData.email}
      onChange={changeHandler} 
      className="outline"/>


      <br/>
      <label htmlFor="country">Country</label>
      <br/>
      <select
      name="country"
      id="country"

      value={formData.country}
      onChange={changeHandler} 
      className="outline">
        <option>India</option>
        <option>United State</option>
        <option>Canada</option>
        <option>Germany</option>
      </select>

      <br/>
      <label htmlFor="streetaddress">Street Address</label>
      <br/>
      <input 
      type="text"
      name="streetaddress"
      id="streetyaddress"
      placeholder="B-25c"
      value={formData.streetaddress}
      onChange={changeHandler} 
      className="outline"/>

       <br/>
      <label htmlFor="city">City Address</label>
      <br/>
      <input 
      type="text"
      name="city"
      id="city"
      placeholder="Mumbai"
      value={formData.city}
      onChange={changeHandler} 
      className="outline"/>

     <br/>
      <label htmlFor="state">State</label>
      <br/>
      <input 
      type="text"
      name="state"
      id="state"
      placeholder="Maharastra"
      value={formData.state}
      onChange={changeHandler} 
      className="outline"/>

      <br/>
      <label htmlFor="postalcode">Postal Code</label>
      <br/>
      <input 
      type="text"
      name="postalcode"
      id="postalcode"
      placeholder="401101"
      value={formData.postalcode}
      onChange={changeHandler} 
      className="outline"/>
      <br/>
      <fieldset>
    <legend>By Email</legend>
    <div className='flex items-start gap-4 mt-2'>
                <div>
                    <input 
                    type="checkbox" 
                    id='comments'
                    name='comments'
                    onChange={changeHandler}
                    checked={formData.comments}
                    className='w-4 h-4 mt-[6px]'
                    />
                </div>
                <div>
                    <label htmlFor="comments"  className='font-medium text-sm'>Comments</label>
                    <p className='text-sm text-gray-500'>Get notified when someones posts a comment on a posting.</p>
                </div>
            </div>
      <div className='flex items-start gap-4 mt-2'>
                <div>
                    <input 
                        type="checkbox" 
                        id='candidates'
                        name='candidates'
                        onChange={changeHandler}
                        checked={formData.candidates}
                        className='w-4 h-4 mt-[6px]'
                        />
                </div>
                <div>
                    <label htmlFor="candidates" className='font-medium text-sm'>Candidates</label>
                    <p className='text-sm text-gray-500'>Get notified when a candidate applies for a job.</p>
                </div>
            </div>

          <div className='flex items-start gap-4 mt-2'>
                <div>
                    <input 
                    type="checkbox" 
                    id='offers'
                    name='offers'
                    onChange={changeHandler}
                    checked={formData.offers}
                    className='w-4 h-4 mt-[6px]'
                    />
                </div>
                <div>
                    <label htmlFor="offers" className='font-medium text-sm'>Offers</label>
                    <p className='text-sm text-gray-500'>Get notified when a candidate accepts or rejects an offer.</p>

                </div>
            </div>
   </fieldset>


  <fieldset>
    <legend>Push Notification</legend>
     <p className='text-sm text-gray-500'>Get notified when a candidate applies for a job.</p>
                <div className='flex gap-4 items-center mt-2'>
                <input 
                type="radio" 
                id='radio1'
                name="pushNotifications" 
                value="everything"
                onChange={changeHandler} 
                className='w-4 h-4'
                />
                <label htmlFor="radio1"  className='font-medium text-sm'>Everything</label>
            </div>

            <div className='flex gap-4 items-center mt-2'>
                <input 
                type="radio" 
                id='radio2'
                name="pushNotifications" 
                value="Same as email"
                onChange={changeHandler} 
                className='w-4 h-4'
                />
                <label htmlFor="radio2"  className='font-medium text-sm'>Same as email</label>
            </div>

           <div className='flex gap-4 items-center mt-2'>
                <input 
                type="radio" 
                id='radio3'
                name="pushNotifications" 
                value="No push notifications"
                onChange={changeHandler} 
                className='w-4 h-4'
                />
                <label htmlFor="radio3"  className='font-medium text-sm'>No push notifications</label>
            </div>
  </fieldset>

  <button
   className='bg-blue-500 font-medium text-white py-2 px-4 rounded-md hover:bg-blue-600
        transition-all duration-200' 
        type='submit'>
    Save</button>
    </form>
   </div>

   
  );
}

export default App;
