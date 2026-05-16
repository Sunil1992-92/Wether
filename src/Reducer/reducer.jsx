import { useReducer } from "react"

let initialState={
    Likes:null,
}
function reducer(state,action){
    switch(action.type){
        case "like":
            return {Likes:state.Likes+1}
        
    }
}


export function Reducer_Demo(){

let [state,dispatch]=useReducer(reducer,initialState);
    function handleClick(){
        dispatch({type:'like'});

    }

    function handleDisLikeClick(){
        dispatch({type:'disLikes'})
    }

    return(
        <div className="container-fluid">

            <h3>Live Video</h3>
            <iframe src="https://www.youtube.com/embed/iDWtuWkuj8g" width={400} height={300}></iframe>
            <div>
                <button onClick={handleClick} className="btn bi bi-hand-thumbs-up">{state.Likes} Likes</button>
               
            </div>

        </div>
    )
}











// import { useReducer } from "react";

// let initialState = {
//     Likes: null,
//     DisLike: null
// };

// function reducer(state, action) {
//     switch (action.type) {
//         case "like":
//             return {
//                 ...state,
//                 Likes: state.Likes + 1
//             };

//         case "dislikes":
//             return {
//                 ...state,
//                 DisLike: state.DisLike + 1
//             };

//         default:
//             return state;
//     }
// }

// export function Reducer_Demo() {

//     let [state, dispatch] = useReducer(reducer, initialState);

//     function handleClick() {
//         dispatch({ type: "like" });
//     }

//     function handleDisLikeClick() {
//         dispatch({ type: "dislikes" });
//     }

//     return (
//         <div className="container-fluid">

//             <h3>Live Video</h3>

//             <iframe
//                 src="https://www.youtube.com/embed/iDWtuWkuj8g"
//                 width={400}
//                 height={300}
//                 title="YouTube video"
//             ></iframe>

//             <div>
//                 <button
//                     onClick={handleClick}
//                     className="btn bi bi-hand-thumbs-up"
//                 >
//                     {state.Likes} Likes
//                 </button>

//                 <button
//                     onClick={handleDisLikeClick}
//                     className="btn bi bi-hand-thumbs-down"
//                 >
//                     {state.DisLike} DisLikes
//                 </button>
//             </div>

//         </div>
//     );
// }