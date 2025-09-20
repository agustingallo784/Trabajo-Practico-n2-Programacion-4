export default function Boton ({ texto }) {
    return (
        <button style = {{
            backgroundColor: "blue",
            color: "white",
            padding: "10 px 15px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
            margin: "5px",
       
        }}
        >
         {texto}
        </button>
    );
}