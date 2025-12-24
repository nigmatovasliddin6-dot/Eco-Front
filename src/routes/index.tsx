import { component$ } from "@builder.io/qwik";
import { routeLoader$, type DocumentHead } from "@builder.io/qwik-city";

export const useUsers = routeLoader$(async () => {
  const javob = await fetch('https://jsonplaceholder.typicode.com/users');
  return await javob.json();
});


export default component$(() => {
  const users = useUsers();

  return (
    <div>
      <div class="p-10">
      <h1 class="text-4xl text-center text-cyan-500 font-black pt-4 pb-12">Foydalanuvchilar:</h1>
      
      <ul>
        {users.value.map((user: any) => (
          <li key={user.id}>
            <h1 class="text-xl text-green-500 font-extrabold p-2">{user.name}</h1> 
            <h1 class="text-xl text-red-500 font-bold px-8">{user.email}</h1>
          </li>
        ))}
      </ul>
    </div>

    {/* cards */}
    <div class="grid grid-cols-3 gap-6 p-12">
      {users.value.map((user: any) => (
          <li key={user.id}>
            <div class="border-2 w-80 h-full shadow-2xl rounded-3xl">
              <img class="w-80 rounded-3xl" src="https://th.bing.com/th/id/R.7503e6cf2543d4ca2be30df8c8f9cdca?rik=nPWaT3vtpG%2bqCg&pid=ImgRaw&r=0" alt="" />
            <h1 class="p-3 text-2xl font-bold">{user.name}</h1> 
            <h1 class="px-3 pb-4 text-xl">{user.email}</h1>
            </div>
          </li>
        ))}
    </div>
    </div>
  );
});

export const head: DocumentHead = {
  title: "Welcome to Qwik",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
