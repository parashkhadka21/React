// import Card from "./Card";
// function App() {
//   let user={
//     name:"mohan",
//     age:20,
//     address:"ktm",
//   };
//   let user2={
//     name:"ram",
//     age:24,
//     address:"bkt"
//   };
//   return (
//     <div>
//       <h1>This is App</h1>

//       <Card user={user}/>
//       <Card user={user2} />

//     </div>
//   );
// }
// export default App;

// // <App/> :to call component

//list in React

// List in React
// import "./App.css"
// function App() {
//   const products = [
//     {
//       title: "Apple 12 pro max ",
//       description: "Apple  12 pro max  kjsbhdvuwhbwuhbouw",
//       price: 250000,
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6UJ1vpGB4c-TlKZy2pJbGTse2O0trwg1Cfw&s",
//     },
//     {
//       title: "Apple 13 pro max ",
//       description: "Apple  13 pro max  kjsbhdvuwhbwuhbouw",
//       price: 350000,
//       image:
//         "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjvZ4Ef5cOzQtZ7No7kKS11JDKb_xGdoNW2g&s",
//     },
//     {
//       title: "Apple 14 pro max ",
//       description: "Apple  14 pro max  kjsbhdvuwhbwuhbouw",
//       price: 450000,
//       image:
//         "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxISEBAPDxAPDxAPEA8QDQ8PEA8PDg8NFREYFhURFhYYHSggGBolGxUVITEhJSkuLi4uFx8zODMsNygtLisBCgoKDg0OGBAQFysdHiUrLS0rLS0tLS0tLS0uNy0rKy0tLSstLS0wLS0rLS0tLS0tLTc3LS03LTUrOC4uLS03Lf/AABEIAOEA4QMBIgACEQEDEQH/xAAcAAEAAgIDAQAAAAAAAAAAAAAABQYDBwECBAj/xABPEAABAgMDBgQPDQgCAwAAAAABAAIDBBEFEiEGBzFBUWETVHGRFBciMjVCU4GSobGys9LTFiMlMzRSYnJzk5TB0RVEZHSio+HwY8QkQ4L/xAAZAQEBAQEBAQAAAAAAAAAAAAAAAQIDBAX/xAAhEQEAAwEAAgEFAQAAAAAAAAAAAQIRAwQSgRMhMWFxI//aAAwDAQACEQMRAD8A3SiIqCIiAiLpGjNYKvc1g2uIaPGg7oo2LlBKN66alxjT41unYuvuilONQPDCCURRfuilONQPvGp7opTjUDwwglEUX7opTjUDwwnuilONQPDCCURRfuilONQPDC5blBKGoE1ANNNHjAb0EmijXW9KjTMwPDauPdBKcZgeGEEmijPdBKcZgeGE90EpxmD4YQSaKM90EpxmD4YT3QSnGYHhhBJooz3QSnGYHhhcst+UJoJqASNPvjcEEkixQJljxWG9jxtY5rvIsqAiIgIiICIiAiIgIiIK/ljlGJKCC0B0aLVsFuobXu2Af7sWoJ2eiTBdGmY15oPVRIxpCaToa1ujkAqeVTmcqZdEtB8Mf+uHChQxsLsX8+HMtXZR2qS8safe4JLIYBwOq936Ek7KBZVaWzsvoDojvqQWgd4OIPiXPR0v/wA/3UL1lrps7F0teQNNBQDmUvZdpGJ1L6XhrGFQmGrf0fL/APN91C9Zcifl9F6IPrQmEeJxKga+TDlW15eypYyWDYRhEB4ebtDBpi8u2661rVFVKFdcLzbj26LzRoOwg4g8qycG35o5gq3LTPBvvtJLdDh8+HXWNuvlVmO7EauRQRVuWgyBDBDBEiPdwcCEB18TCtaY3RVtaYm8AKVqJuyM1s1MsES1JyJADhUScuGjgwcaO7RrtoAO81XhyKlGzNvw+EFWyMqI8NpFQYpDXNPefHvD6oW7U1YjWsxmTs/u8/8AeS/slx0lLO7vP/ey/slssldCU1chpjKXIawZBzGTc5aDHxGlzIbHQYkQsrS+QIOArUY6aGmgqE/Z+TPHLW8CF7JXHOfm9mJ+ZbNysSFUwmQ4sKK4soWE0c00IoQcRhiK41wpfShtL+F+/wD8KszDv+z8meOWt4EL2SmsmsiLBn3PZKTloOiMbedDe6DDfcrS8AYOIqRoOFQoLpQ2l/C/f/4Vxza5vJiTm+jJuJCBhwnw4MOC8vLi9t0ueaAUDScNtNFMakQ9nSUs7u8/97L+yXPSTs/u8/8AeS/slscFd2lZ1vIann82E3Jjh7Hn4znwxUS8Uhrn01NcOpJ3EDlVvzX5dG0Ib4Mw3gpyXwjMILb1MKgHQcDhpwNdFTa1qa12CSyrlYsIXWz0JrowGALnXmv5zDa47SSrEszDdSIi0yIiICIiAiIgIiINIZaPP7Wjfbwqcl0LUU80mved3qUPNgts5cn4WjfbwvNWtHQrzRtFCCNIwWVeGFaJbD4O4w0a8B1OqBc5pJrX6FMdROuhHayWkOvbcB+ZWQypr2h3lor+niXrl4F3HXtVmdTEpCFcSQ0DFznGjQN64Fpy1OD6JiXSakCG8wb22lceVQtqRybrO1xJG2g/3xriFKkjAily/qoBdvAEahjSu1WKzJNohYYsOgDgWvY6tx7DVp2jcdxVjlX1htP0G+RUbJ+MffoXaGEYoHzYjSMRswqO+rnIO96b9ULMrCQzVH4cna8RZo2VgUW43OWms17qW3O/yLP+utsxZhMahmdEWB8ZeGPOLwxZ7etRVpKPmFjM0oSJP71gdP71fUWITSyMmFWWz6zMn96nqLRDjLOx6rkKe3r3QJxJqJprlqrOR2fsenc2aftoi2TCmKrWecJ1bfsf7NnpnrOMz+G6yiFFpgREQEREBERAREQaJy7PwtG+2h+atZxJm60DcCTsGrv/AKFbKzgOpasw7U2LCJ5KLVVoNILmntHAHvYeUFZV2E8/SG4fWiV8Rp4l7ZSbDxv/AN0/qscCbg9TeYTdhRWkigLozuscT80CmGFKFeSTPVEjRUf7zLdqxEMxL1TcK9uOo6l5BBiaAHHVgdWzkUgcVhEUV0mm2qzEq9lnweCa+pBixAGup2kOoJB3mgw2V2q22c73pv1VUYYpo7ytdnfFU2CnMpKw92b+JdtmdP8ABMHoFsGan961hktHpa04dsozyQFZpue04r1cue11ytfLYk5m0d6jY1o71CTNob1GxrQ3q2rjpFlhiWjvWB1o71WXz+9YTP71za1bW2jvWaHaO9UwT+9ZmT+9DV5g2jvUlLWjvWv4Fob1Jytob1utdZmzYUtP71Sss4t63bIP0WD+89eyUnt6hLbjXrasrcGelenXnldc46bOPoQouSuF53QREQEREBERAREQaIzgNBtKcB1uZ5q19a8kb14YnXrDgr9lxFDrSmyPn3e+0lp8bVBvaHYEVWWlFdBGtrhuvUHjFV6ZeGdmjQADQK1OkGFd4cnTrXvHISE1MVsNOw8xWNsg4nAOI3NcTTvK2dDnukTwyuegwdLnu5XEppiIlJN14VHVdqzTT6TtlNmn87HCZdYANQ8axwYLW9aAFkecDyKKirOi3LVmd8swf0QT+SkJ2d04qvzEe7acT6UNrf7DT+STs0vpePMfS+XjvE/V+GaanN6jo02vFMTK8T4y49JeiEg6a3rGZtR5eut5cZs0khNrIya3qJvLsHpFhOwptSMtOb1VWRl7JeZXaksyvMjO71giR71tWbu4LxxHqGk5rQskjNj9ryrziIRYTto1pefKu/kT/l8vPWJ+q+qiiVRfPeoREQEREBERAREQfP2WR+EZv7aJ6V6iWlSmWh+EZv7WJ6V6hwVlWcFdgVgDl2DlMXWYFdwVhBXaqDMCjjgsYcj3YHkQVDKSKWzz3VqW8ASa1J95ZXHWsE5HroOCyZW/LIvJC9CxRgdUU2eRenj0yJq52j766veuiFFytbZaERFkEREBd2PXRFqtskSknHpSp5Vmydi356G49s6Ie9cdQKKJoKbfIpHJX5ZB5X+jcuvbpsRVmsffX2GFygRcWhERAREQEREBERB8/Zew7tpzba16su8JznU8aggVP5xuyk3ys81VwOWVZQV2BWIFdgUGUOXcFeaLEutLtgqol0w4mt413EiiCWbMOdEutwYwm+aaTs5163HAqvPmHHS5x75UvLXgwXjU0rjpAOpDVZyqdWbiHa2CcTU/Es3KKa4g1GBClMp/lT/qQPQMUUqj1iW4QF0IVc0ViQh1wGtzRrbu1ci8i7Q3lpDmktIILS0kEEawdSlWTsCNhNMdDiH95l2tvE7YkI0a/lBaeVanJ/qfhEIpsZOPiYysaXmwa0bDithx6DbCi3XV5ARvXnj5PTjOvk5tu90vGA56LKoxFJwcnpx/WSc27e2Xikc9FnOTj4fyqNLSgFKtiRWxI1DshQrz68oCCFXq6HuAPiihcKw4Z65w1OcNTfL417XTkCDhLMdFiD95mGtw3w4IJDTvcXHkUVEiFxLnEucTVznElxO0k6VqMhPvLhzqmp0lTGRsK/PyrK0vxLldl4EV8ahlO5DdkpL7dnlWVfXqIUVBERAREQEREBERB8/ZyOys3ys81VxWLOT2Vm+Vnmqt1WWneq5BXQFcojmMKtcNow5VD1UvVeWNJ1NQaV0imvcg8dVLSce8zGtW4E6jgvI6Q2O5wvXDaGtujQPGdqCu5TfKn/UgegYotSmU3yl/1IHoGKMa0kgAEkkAAYkk6gqjhTsKwGw2iJPxuhGkBzYAZws9EadBEKoDAdsRzd1VhhzIlfirrprXFwc2W+jD1GJtfq7XHqlFRHlxLnEuc4lznOJLnOJqSSdJQTwtmVhYStnw3kV99n3umYh38G27DHIWu5V2l8tp6HXgIkKWrqlpSTl/MhgnvquogsUxltPRPj4sKY3TMrKTA/uQyuptuWi4TVnwQTQcLIvfKRRtNw3oZ5Lo5VX0QTsSwWxQX2fG6KABLpd7eCnobRWp4KpEQb4bnbwFBLsx5aQ5pLXNILXA0II0EHUVKxJoTXx1GzXax8GiYOpsXVf2P19ttQRCncheyUl9uzyqDc0gkEEEEgg4EEaQVOZC9kpL+Yh+VB9elEKKgiIgIiICIiAiIg+fM5PZWb5Weaq0rHnK7KzfKzzVWqrLTvVAV0qlUGSqXljql5BlvI52Cx3lwXIIPKX5S/6kD0DF5ILrjb4691Qw/Nbrdy6h317coGXptzRpLZcDvwWLzzkLmGA5F1pTYmXK1oiYh4UXJC4WJjGxERQEREBEXICsRo9EV19t49e0AOOtzNAPKNHMpTIXslJfzEPyqPk4ePLgeRSeRkO7ako06plg8a3emREsVtszD66KIUWGxERAREQEREBERB885y+ys3ys81Vmqsuc4/Cs1ys81VeqyrvVcVXWq4qg71Sq6VSqDvVHFdKrglBhjwb0+d0KE4/h2/qFjn5fEqUs6HetGKNkrDP9uEPzWe0JPSvocKby39vk+T5Hr5Hr+oU2NCWAhTszKLwRZdcb83s59ol4EXodBXTglxmjv7QxIsvBLs2CkUPaGEBZoUJZ4cuvfLyi7U5uHTtEQ5kJfEKQsSDdtiT+lFgu/L8l67Pk9GCyMhXbZs7eYPpHLv355y14vH8j28j1/Uvp0ohReB9YREQEREBERAREQfO2c8/C01ys81Veqs+dDstNcrPNVVqsq71XFV1quKoO9UqulUQdqo4rrVcOOCCeyWl79pTA2ScI/wBMBWGdstR2byHetWaH8DC8kBbAmpHcvfw6ZTHx/L8eL9vZrSbsvcoqPZu5bJmrO3KKmLM3KWtrpzpjX0Sz9yxGQV3i2XuXndZe5c3eFQEgssOz9ytTbL3L0QrL3IK1As3cpSVsvcrBL2ZuUrK2duXStscOlNQ0lZSi7Vl7ls2WNvBn+65bElpHcqZlfCu23ZI3M9M9Xv03njl4vjxXvFv632UQovE+wIiICIiAiIgIiIPnPOj2Wmv/AI8iqys+dE/C83hrZTeLulVZZVyi4qlUHKLqiDsuCuFwUF7zVsrbE3/IQv8Arra0aVWrc0FTbE3UU+D4eFa8XW5XQV1rbIcOlNnVejSW5eGLIblaXy6wOldy17Meipvs3csJszcraZTcuvQe5TVxVBZm5ZWWbuVm6D3LsJTcmmIGFIbl7oEkpVsqs7JdX2T1eKFKrW2cBlLdsj6jPTvW3GwVqnOYKW9Y9BXqIe794es2tsN0pk63WUQosOwiIgIiICIiAiIg+fM8UqWWrEcR1MaFCe07aChVKX0FnOyOM/AbEg06Kl73BV7dh0w/98eAWgJqXfCeYcZjoT24OY8UI/VZVjRcVSqDlFxVKoOUK4qlUF3zTzjYdtMvkDoyz2w4Z1GKxjKjwoEQcoW+S1fKsF5PB3Iggx5eII0nGJDQ1wN4wnPODReF5pOAJdXB1RtmwM8cEAQbVgxpSYYAHvbCc6E/6VzrmV2UI3qszDZxYuhYqkM61jn99pyy837NcHOnY/HR+Hm/Zq6zi2cGuODVT6adj8dH4eb9muOmnY/HR+Hm/Zq6mLbwa5ENVHpp2Px0fh5v2a56adj8dH4eb9mmmLeGLuGKnDOnY/HR+Hm/Zrk51bHH77zS837NTVxcw1agytPROVUhAh9V0NDhCNTtHEviGveeznXvt/PJLhphWXCjTkw4EQ3OhObCaaddd699NlByr3Zp8i40B8W07QJdOzV40dQvYHmrid55uYExqIbMREVUREQEREBERAREQFF2zk/LTQpMQmv3lrb3ORVSiIKcc2Vmdw5i31Vx0sbM7gedv6K5IgpvSwszuB52+quOlhZvcTzt9VXNEFM6WFm9xPOz1U6WFm9xdzs9VXNEFMOa+ze4u52equwzaWfduXIpZSghuiB8NorXqWEUbp1BXFEFJOauyzT/AMfRs4MDRrAbinSrsvi/o/VV2RBSulXZfF/R+qnSssvi/o/VV1RBSulZZfF/R+qnSssvi3meqrqiCl9Kyy+LD+j1VyM1tl8WH9Hqq5oghLFyUlJQ1l4DGHbdYTz0qptEQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQEREBERAREQf/Z",
//     },
//   ];
//   return( 
//   <div class="parent">
// {/*  */}
//     {products.map((item)=>{  
//       return(
//       <div class="child">
//         <img src={item.image} alt=""/>
//         <h1>{item.title}</h1>
//         <h1>{item.description}</h1>
//         <h1>{item.price}</h1>
//       </div>
//       );
//     })}
   
//      </div>
//   );
// }

// export default App;