import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Pill, Package, Truck, ShoppingBag, Plus, Minus, Edit } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PharmacyPortal = () => {
  const navigate = useNavigate();
  const [newMedicine, setNewMedicine] = useState({ name: "", stock: "", price: "" });
  const [isDeliveryEnabled, setIsDeliveryEnabled] = useState(true);

  const [medicineInventory, setMedicineInventory] = useState([
    { id: 1, name: "Paracetamol 500mg", stock: 150, price: 5.50, status: "in-stock" },
    { id: 2, name: "Amoxicillin 250mg", stock: 0, price: 45.00, status: "out-of-stock" },
    { id: 3, name: "Omeprazole 20mg", stock: 25, price: 120.00, status: "low-stock" },
    { id: 4, name: "Metformin 500mg", stock: 80, price: 15.50, status: "in-stock" },
    { id: 5, name: "Losartan 50mg", stock: 3, price: 85.00, status: "low-stock" },
  ]);

  const pendingOrders = [
    { id: 1, customer: "Rajesh Kumar", medicines: ["Paracetamol 500mg x2", "Cough Syrup x1"], total: 145.50, status: "pending", time: "10 min ago" },
    { id: 2, customer: "Priya Sharma", medicines: ["Omeprazole 20mg x1"], total: 120.00, status: "ready", time: "25 min ago" },
    { id: 3, customer: "Amit Singh", medicines: ["Metformin 500mg x3"], total: 46.50, status: "delivered", time: "1 hour ago" },
  ];

  const getStockStatus = (stock: number) => {
    if (stock === 0) return { variant: "destructive", label: "Out of Stock" };
    if (stock <= 10) return { variant: "secondary", label: "Low Stock" };
    return { variant: "default", label: "In Stock" };
  };

  const updateStock = (id: number, change: number) => {
    setMedicineInventory(prev =>
      prev.map(medicine => {
        if (medicine.id === id) {
          const newStock = Math.max(0, medicine.stock + change);
          let status = "in-stock";
          if (newStock === 0) status = "out-of-stock";
          else if (newStock <= 10) status = "low-stock";
          
          return { ...medicine, stock: newStock, status };
        }
        return medicine;
      })
    );
  };

  const addNewMedicine = () => {
    if (newMedicine.name && newMedicine.stock && newMedicine.price) {
      const stock = parseInt(newMedicine.stock);
      let status = "in-stock";
      if (stock === 0) status = "out-of-stock";
      else if (stock <= 10) status = "low-stock";

      setMedicineInventory(prev => [...prev, {
        id: Date.now(),
        name: newMedicine.name,
        stock: stock,
        price: parseFloat(newMedicine.price),
        status
      }]);
      setNewMedicine({ name: "", stock: "", price: "" });
    }
  };

  return (
    <div className="min-h-screen bg-medical-green-light p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Pharmacy Portal</h1>
            <p className="text-muted-foreground">Manage inventory and serve patients efficiently</p>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Package className="h-5 w-5 text-primary" />
                Total Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{medicineInventory.length}</div>
              <p className="text-sm text-muted-foreground">In inventory</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-accent" />
                Orders Today
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-sm text-muted-foreground">Active orders</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Truck className="h-5 w-5 text-medical-orange" />
                Deliveries
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-sm text-muted-foreground">To be delivered</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Revenue Today</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹2,450</div>
              <p className="text-sm text-medical-green">+15% from yesterday</p>
            </CardContent>
          </Card>
        </div>

        {/* Delivery Toggle */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Store Settings</span>
              <div className="flex items-center gap-3">
                <span className="text-sm">Home Delivery Enabled</span>
                <Switch checked={isDeliveryEnabled} onCheckedChange={setIsDeliveryEnabled} />
              </div>
            </CardTitle>
          </CardHeader>
        </Card>

        <Tabs defaultValue="inventory" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="inventory">Medicine Inventory</TabsTrigger>
            <TabsTrigger value="orders">Customer Orders</TabsTrigger>
            <TabsTrigger value="analytics">Sales Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="inventory" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Pill className="h-5 w-5" />
                      Medicine Inventory
                    </CardTitle>
                    <CardDescription>Manage your medicine stock levels</CardDescription>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Add Medicine
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Medicine</DialogTitle>
                        <DialogDescription>Enter the details of the new medicine</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="name">Medicine Name</Label>
                          <Input
                            id="name"
                            value={newMedicine.name}
                            onChange={(e) => setNewMedicine(prev => ({ ...prev, name: e.target.value }))}
                            placeholder="e.g., Paracetamol 500mg"
                          />
                        </div>
                        <div>
                          <Label htmlFor="stock">Stock Quantity</Label>
                          <Input
                            id="stock"
                            type="number"
                            value={newMedicine.stock}
                            onChange={(e) => setNewMedicine(prev => ({ ...prev, stock: e.target.value }))}
                            placeholder="e.g., 100"
                          />
                        </div>
                        <div>
                          <Label htmlFor="price">Price (₹)</Label>
                          <Input
                            id="price"
                            type="number"
                            step="0.01"
                            value={newMedicine.price}
                            onChange={(e) => setNewMedicine(prev => ({ ...prev, price: e.target.value }))}
                            placeholder="e.g., 25.50"
                          />
                        </div>
                        <Button onClick={addNewMedicine} className="w-full">Add Medicine</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {medicineInventory.map((medicine) => (
                    <div key={medicine.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{medicine.name}</p>
                        <p className="text-sm text-muted-foreground">₹{medicine.price.toFixed(2)} per unit</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-center">
                          <p className="text-lg font-bold">{medicine.stock}</p>
                          <Badge variant={getStockStatus(medicine.stock).variant as any}>
                            {getStockStatus(medicine.stock).label}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStock(medicine.id, -1)}
                            disabled={medicine.stock === 0}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => updateStock(medicine.id, 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="orders" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Customer Orders</CardTitle>
                <CardDescription>Manage incoming orders and deliveries</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {pendingOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex-1">
                      <p className="font-medium">{order.customer}</p>
                      <div className="text-sm text-muted-foreground">
                        {order.medicines.map((medicine, index) => (
                          <span key={index}>
                            {medicine}
                            {index < order.medicines.length - 1 && ", "}
                          </span>
                        ))}
                      </div>
                      <p className="text-sm font-medium">Total: ₹{order.total.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">{order.time}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={
                        order.status === "pending" ? "secondary" :
                        order.status === "ready" ? "default" : "outline"
                      }>
                        {order.status}
                      </Badge>
                      {order.status === "pending" && (
                        <Button size="sm">Prepare Order</Button>
                      )}
                      {order.status === "ready" && (
                        <Button size="sm" variant="outline">Mark Delivered</Button>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Sales Analytics</CardTitle>
                <CardDescription>Track your pharmacy performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Sales analytics and reports coming soon</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default PharmacyPortal;