-- Create Row Level Security policies for data protection

-- Users policies
CREATE POLICY "Users can view their own profile" ON users
    FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" ON users
    FOR UPDATE USING (auth.uid() = id);

-- Cars policies (public read, advisor/admin write)
CREATE POLICY "Anyone can view available cars" ON cars
    FOR SELECT USING (status = 'available');

CREATE POLICY "Advisors and admins can manage cars" ON cars
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() 
            AND users.role IN ('advisor', 'admin')
        )
    );

-- Accessories policies (public read, admin write)
CREATE POLICY "Anyone can view accessories" ON accessories
    FOR SELECT USING (true);

CREATE POLICY "Admins can manage accessories" ON accessories
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() 
            AND users.role = 'admin'
        )
    );

-- Cart policies (users can only access their own cart)
CREATE POLICY "Users can manage their own cart" ON cart_items
    FOR ALL USING (auth.uid() = user_id);

-- Orders policies (users can only see their own orders)
CREATE POLICY "Users can view their own orders" ON orders
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own orders" ON orders
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Order items policies
CREATE POLICY "Users can view their order items" ON order_items
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM orders 
            WHERE orders.id = order_items.order_id 
            AND orders.user_id = auth.uid()
        )
    );

-- Consultations policies
CREATE POLICY "Users can view their own consultations" ON consultations
    FOR SELECT USING (
        auth.uid() = user_id OR 
        auth.uid() = advisor_id OR
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() 
            AND users.role = 'admin'
        )
    );

CREATE POLICY "Users can create consultations" ON consultations
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Advisors can update assigned consultations" ON consultations
    FOR UPDATE USING (
        auth.uid() = advisor_id OR
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() 
            AND users.role = 'admin'
        )
    );

-- Consultation messages policies
CREATE POLICY "Consultation participants can view messages" ON consultation_messages
    FOR SELECT USING (
        EXISTS (
            SELECT 1 FROM consultations 
            WHERE consultations.id = consultation_messages.consultation_id 
            AND (consultations.user_id = auth.uid() OR consultations.advisor_id = auth.uid())
        ) OR
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() 
            AND users.role = 'admin'
        )
    );

CREATE POLICY "Consultation participants can send messages" ON consultation_messages
    FOR INSERT WITH CHECK (
        EXISTS (
            SELECT 1 FROM consultations 
            WHERE consultations.id = consultation_messages.consultation_id 
            AND (consultations.user_id = auth.uid() OR consultations.advisor_id = auth.uid())
        ) AND auth.uid() = sender_id
    );

-- User gallery policies
CREATE POLICY "Anyone can view public gallery items" ON user_gallery
    FOR SELECT USING (is_public = true);

CREATE POLICY "Users can view their own gallery items" ON user_gallery
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own gallery items" ON user_gallery
    FOR ALL USING (auth.uid() = user_id);

-- Gallery likes policies
CREATE POLICY "Users can manage their own likes" ON gallery_likes
    FOR ALL USING (auth.uid() = user_id);

-- Car comparisons policies
CREATE POLICY "Users can manage their own comparisons" ON car_comparisons
    FOR ALL USING (auth.uid() = user_id);
