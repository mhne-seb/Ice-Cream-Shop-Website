namespace ICECREAMSHOP.Models
{
    public class CustomIceCream
    {
        public int Id { get; set; }
        public string Flavor { get; set; } 
        public string Container { get; set; } // "cup", "cone"
        public List<string> Toppings { get; set; } = new List<string>();
        public decimal Price { get; set; }
    }
}