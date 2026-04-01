namespace ICECREAMSHOP.Models
{
    public class IceCreamItem
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public decimal Price { get; set; }
        public string Category { get; set; } // "cup", "cone", "bestseller"
        public string Image { get; set; } 
        public bool IsBestseller { get; set; }
    }
}