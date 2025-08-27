import { Card, CardHeader } from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const StatsPage = () => {
  return (
    <div className="max-w-xl mx-auto">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="w-12 h-12">
              <AvatarImage src="https://github.com/shadcn.png" />
              <AvatarFallback>KSH</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl sm:text-2xl font-semibold">John Doe</h2>
              <p className="text-sm text-muted-foreground">Joined 2024</p>
            </div>
          </div>
        </CardHeader>
      </Card>
      <div></div>
    </div>
  );
};

export default StatsPage;
