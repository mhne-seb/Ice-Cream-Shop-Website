namespace ICECREAMSHOP.Models
{
    public class Cart
    {
        public List<CartItem> Items { get; set; } = new List<CartItem>();
        
        public decimal GetSubtotal()
        {
            return Items.Sum(x => x.Price * x.Quantity);
        }
        
        public decimal GetTax()
        {
            return GetSubtotal() * 0.08m;
        }
        
        public decimal GetTotal()
        {
            return GetSubtotal() + GetTax();
        }
    }
}