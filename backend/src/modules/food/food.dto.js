class FoodDTO {
    constructor({ id, name, description, price, is_available, created_at }) {
      this.id = id;
      this.name = name;
      this.description = description;
      this.price = price;
      this.is_available = is_available;
      this.created_at = created_at;
    }
  }
  
  module.exports = FoodDTO;
  