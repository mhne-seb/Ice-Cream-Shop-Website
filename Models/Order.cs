namespace ICECREAMSHOP.Models
{
    public class Order
    {
        public int Id { get; set; }
        public string OrderNumber { get; set; }
        public List<CartItem> Items { get; set; } = new List<CartItem>();
        public decimal Total { get; set; }
        public DateTime OrderDate { get; set; }
        public string Status { get; set; } // "pending", "confirmed", "completed"
    }
}